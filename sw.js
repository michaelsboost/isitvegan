/* Is It Vegan? — Offline application shell.
 * Live API requests are deliberately not intercepted or cached here.
 */
'use strict';
const PREFIX = 'isitvegan-shell-';
const ASSETS = [
    "index.html",
    "manifest.json",
    "dist/bundle.css",
    "dist/script.js",
    "src/pwa.js",
    "imgs/logo.svg",
    "imgs/logo-192x192.png",
    "imgs/logo-256x256.png",
    "imgs/logo-384x384.png",
    "imgs/logo-512x512.png",
    "imgs/logo-maskable-512.png"
];
const scope = self.registration.scope;
const url = path => new URL(path, scope).href;
const SHELL = new Set(ASSETS.map(url));
const ALPINE = 'https://cdn.jsdelivr.net/npm/alpinejs@3.14.1/dist/cdn.min.js';
const CACHE = PREFIX + '29eee2fc2aad3b7a';

// Install atomically: a failed core download leaves the previous worker intact.
self.addEventListener('install', event => {
    event.waitUntil((async () => {
        const cache = await caches.open(CACHE);
        await cache.addAll(ASSETS.map(path => new Request(url(path), { cache: 'reload' })));
        // Optional external dependency must not prevent shell installation.
        try { await cache.add(ALPINE); } catch (error) { console.warn('Optional Alpine cache unavailable:', error); }
    })());
});

// Let existing tabs finish using their current build before activating an update.
self.addEventListener('activate', event => {
    event.waitUntil((async () => {
        for (const key of await caches.keys()) {
            if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
        }
        await self.clients.claim();
    })());
});

self.addEventListener('fetch', event => {
    const request = event.request;
    if (request.method !== 'GET') return;
    const target = new URL(request.url);
    const root = new URL(scope);
    const appNavigation = request.mode === 'navigate' && target.origin === root.origin &&
        (target.pathname === root.pathname || target.pathname === root.pathname + 'index.html');

    // Use a coherent cached shell, including shareable query-string routes.
    if (appNavigation || SHELL.has(request.url) || request.url === ALPINE) {
        event.respondWith((async () => {
            const cache = await caches.open(CACHE);
            const key = appNavigation ? url('index.html') : request.url;
            const cached = await cache.match(key);
            return cached || fetch(request);
        })());
    }
    // All other requests, including evidence APIs, use normal browser networking.
});
