/* Is It Vegan? — Progressive Web App lifecycle. */
(() => {
    'use strict';

    // Keep the native install prompt until the user explicitly requests it.
    let installPrompt = null;
    const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    const actions = document.querySelector('.rc3-header-actions');
    const install = document.createElement('button');
    install.type = 'button';
    install.setAttribute('aria-label', 'Install Is It Vegan?');
    install.title = 'Install app';
    install.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    if (actions && !standalone()) actions.prepend(install);

    window.addEventListener('beforeinstallprompt', event => {
        event.preventDefault();
        installPrompt = event;
    });
    window.addEventListener('appinstalled', () => {
        installPrompt = null;
        install.remove();
    });
    install.addEventListener('click', async () => {
        if (installPrompt) {
            const prompt = installPrompt;
            installPrompt = null;
            await prompt.prompt();
            const choice = await prompt.userChoice;
            if (choice.outcome === 'accepted') install.remove();
        } else {
            alert('To install Is It Vegan?, open your browser menu and choose Install app or Add to Home Screen. On iPhone or iPad, use Safari’s Share menu and Add to Home Screen.');
        }
    });

    // A small status notice distinguishes offline access from live evidence.
    const status = document.createElement('div');
    status.setAttribute('role', 'status');
    status.style.cssText = 'position:fixed;bottom:calc(80px + env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);z-index:1000;max-width:90%;width:max-content;padding:10px 14px;border:1px solid #58715e;border-radius:12px;background:#172820;color:#e5f5e8;font:13px system-ui;text-align:center;pointer-events:none';
    status.textContent = 'Offline · Live product, certification and recall research require internet.';
    function updateConnectivity() {
        if (navigator.onLine) status.remove();
        else if (!status.isConnected) document.body.append(status);
    }
    window.addEventListener('online', updateConnectivity);
    window.addEventListener('offline', updateConnectivity);
    updateConnectivity();

    // Scope registration to this repository, not the entire custom domain.
    if ('serviceWorker' in navigator && window.isSecureContext) {
        navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
            .catch(error => console.warn('PWA registration failed:', error));
    }
})();
