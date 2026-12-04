/* Framework-independent embed templates and native in-app editor. */
(function (global) {
    'use strict';
    const base = 'https://michaelsboost.com/isitvegan/';
    const styles = ['Button', 'Badge', 'Icon', 'Animated button', 'Banner', 'Animated card', 'Floating launcher'];
    const defaults = { style: 'Animated card', accent: '#ed3978', background: '#090909', text: '#f4f0f1', border: '#382d32', radius: 0, width: 675, speed: 3, glow: 5, label: 'Is It Vegan?', headline: 'Know before you buy.', animation: true, transparent: false, logo: false, target: '_blank', action: 'ingredients', scan: true, upload: true, type: true, font: 'system-ui', format: 'HTML', position: 'right' };
    const state = { ...defaults };
    const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
    const color = (v, fallback) => /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
    const number = (v, min, max) => Math.max(min, Math.min(max, Number(v) || min));
    const route = mode => base + '#page=scan&mode=' + (mode === 'barcode' ? 'barcode' : 'ingredients');
    const logo = '<path d="M5 17V10a5 5 0 0 1 5-5h7M31 5h7a5 5 0 0 1 5 5v7M43 31v7a5 5 0 0 1-5 5h-7M17 43h-7a5 5 0 0 1-5-5v-7M13 33C11 17 25 12 36 12c0 15-8 23-20 23M13 38l15-16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
    const sizes = { Button: [184,44], Badge: [156,26], Icon: [48,48], 'Animated button': [218,54], Banner: [400,126], 'Animated card': [675,541], 'Floating launcher': [166,48] };
    const naturalWidth = s => sizes[s.style][0];
    function graphic(s, linked = false) {
        const a = color(s.accent, defaults.accent), bg = s.transparent ? 'none' : color(s.background, defaults.background), fg = color(s.text, defaults.text), border = color(s.border, defaults.border);
        const card = s.style === 'Animated card', banner = s.style === 'Banner', icon = s.style === 'Icon', animated = ['Animated card', 'Banner', 'Animated button'].includes(s.style);
        const [w,h] = sizes[s.style];
        const r = number(s.radius, 0, 40), font = s.font === 'serif' ? 'serif' : s.font === 'monospace' ? 'monospace' : 'system-ui,sans-serif';
        const txt = (x,y,t,size,fill=fg,weight=600) => `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" font-weight="${weight}">${escape(String(t).slice(0, card ? 34 : 25))}</text>`;
        const mark = (x,y,size) => `<g transform="translate(${x} ${y}) scale(${size/48})" color="${a}">${logo}</g>`;
        const scan = (x,y,scale) => `<g transform="translate(${x} ${y}) scale(${scale})" fill="none"><path d="M2 18V2H18M182 2H198V18M2 102V118H18M182 118H198V102" stroke="${a}"/><rect x="65" y="15" width="70" height="90" rx="4" stroke="${fg}"/><path d="M75 30H125M75 43H115M75 56H125M75 69H110M75 82H120" stroke="${fg}" stroke-width="3" opacity=".55"/><g class="iv-embed-beam" stroke="${a}" transform="translate(0 5)"><path d="M8 0H192" stroke-width="${number(s.glow,0,16)}" opacity=".18"/><path d="M8 0H192" stroke-width="1.5"/>${s.animation ? `<animateTransform attributeName="transform" type="translate" values="0 5;0 115;0 5" calcMode="linear" dur="${number(s.speed,1,10)}s" begin="0s" repeatCount="indefinite"/>` : ''}</g></g>`;
        const actions = [['Scan label','barcode',s.scan],['Upload photo','ingredients',s.upload],['Type ingredients','ingredients',s.type]].filter(x=>x[2]);
        const link = (body,mode) => linked ? `<a href="${route(mode)}" target="${s.target === '_self' ? '_self' : '_blank'}" rel="noopener noreferrer">${body}</a>` : body;
        let body = `<rect x=".5" y=".5" width="${w-1}" height="${h-1}" rx="${r}" fill="${bg}" stroke="${border}"/>`;
        if (card) {
            // Coordinates measured from the supplied 675 × 541 GoVegan reference.
            body += (s.logo ? mark(23,22,20) : '') + `<text x="${s.logo ? 50 : 23}" y="39" fill="${a}" font-size="14" font-weight="700" letter-spacing="2.1">${escape(s.label.toUpperCase())}</text>`;
            body += `<path d="M638 38l8-8m-6 0h6v6" fill="none" stroke="${a}" stroke-width="1.5"/>`;
            body += `<svg x="23" y="62" width="628" height="314" viewBox="0 0 628 314"><defs><radialGradient id="iv-scan-bg"><stop stop-color="${a}" stop-opacity=".075"/><stop offset="1" stop-color="${a}" stop-opacity=".015"/></radialGradient></defs><rect width="628" height="314" fill="url(#iv-scan-bg)"/><path d="M1 28V1H28M600 1H627V28M1 286V313H28M600 313H627V286" fill="none" stroke="${a}" stroke-width="2"/><svg x="110" y="43" width="408" height="228" viewBox="0 0 180 100" fill="none"><rect x="38" y="8" width="104" height="84" rx="3" stroke="${fg}"/><path d="M52 23h76M52 34h54M52 45h76M52 56h62M52 67h76M52 78h43" stroke="${fg}" stroke-width="3" opacity=".6"/></svg><g class="iv-embed-beam" transform="translate(0 66)" stroke="${a}"><path d="M50 0H578" stroke-width="${number(s.glow,0,16)*3}" opacity=".035"/><path d="M50 0H578" stroke-width="${number(s.glow,0,16)}" opacity=".12"/><path d="M50 0H578" stroke-width="1"/>${s.animation ? `<animateTransform attributeName="transform" type="translate" values="0 30;0 284;0 30" dur="${number(s.speed,1,10)}s" begin="0s" repeatCount="indefinite"/>` : ''}</g></svg>`;
            body += `<text x="23" y="421" fill="${fg}" font-size="24" font-weight="700" letter-spacing="-.7">${escape(s.headline)}</text>`;
            const bw = (628 - 7 * (actions.length - 1)) / Math.max(actions.length, 1);
            actions.forEach(([label,mode],i)=> { const x=23+i*(bw+7); body += link(`<rect x="${x}" y="460" width="${bw}" height="46" fill="${a}" fill-opacity=".035" stroke="${border}"/><text x="${x+bw/2}" y="488" text-anchor="middle" font-size="12" font-weight="700" fill="${fg}">${label}</text>`,mode); });
        } else if (banner) {
            body += scan(14,14,.8) + txt(190,34,s.label,12,a,700) + txt(190,62,s.headline,14) + txt(190,94,'Check ingredients ↗',12,a);
        } else if (icon) {
            body = `<rect x=".5" y=".5" width="47" height="47" rx="${r || 12}" fill="${bg}" stroke="${border}"/>` + mark(7,7,34);
        } else if (s.style === 'Badge') {
            body = `<rect x=".5" y=".5" width="155" height="25" rx="${r || 5}" fill="${bg}" stroke="${border}"/><rect x="1" y="1" width="27" height="24" rx="4" fill="${a}" fill-opacity=".18"/>` + mark(5,4,18) + txt(34,17,s.label,11,fg,700) + txt(139,17,'↗',11,a);
        } else if (s.style === 'Floating launcher') {
            body = `<rect x=".5" y=".5" width="165" height="47" rx="${r || 24}" fill="${bg}" stroke="${a}"/><circle cx="25" cy="24" r="17" fill="${a}" fill-opacity=".16"/>` + mark(12,11,26) + txt(48,29,s.label,13,fg,700) + txt(146,28,'↗',12,a);
        } else if (animated) {
            body = `<rect x=".5" y=".5" width="217" height="53" rx="${r || 8}" fill="${bg}" stroke="${border}"/>` + scan(8,6,.34) + txt(84,32,s.label,15,fg,700) + txt(198,31,'↗',13,a);
        } else {
            body = `<rect x=".5" y=".5" width="183" height="43" rx="${r || 7}" fill="${bg}" stroke="${a}"/>` + mark(10,9,26) + txt(44,28,s.label,14,fg,700) + txt(165,27,'↗',12,a);
        }
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${escape(s.label)}" font-family="${font}"><style>@media(prefers-reduced-motion:reduce){.iv-embed-beam{display:none}}</style>${body}</svg>`;
    }
    function output(s, format) {
        const svg = graphic(s, format === 'SVG');
        const width = number(s.width,26,1000), target = s.target === '_self' ? '_self' : '_blank';
        const href = route(s.action), alt = escape(s.label);
        const data = 'data:image/svg+xml,' + encodeURIComponent(graphic(s));
        const floating = s.style === 'Floating launcher' ? `position:fixed;bottom:20px;${s.position==='left'?'left':'right'}:20px;z-index:9999;` : '';
        const img = `<img src="${data}" alt="${alt}" style="display:block;width:100%;height:auto;border:0">`;
        const anchor = `<a href="${href}" target="${target}" rel="noopener noreferrer" style="display:inline-block;width:${width}px;max-width:100%;${floating}">${img}</a>`;
        const actions = s.style === 'Animated card' ? [['Scan label','barcode',s.scan],['Upload photo','ingredients',s.upload],['Type ingredients','ingredients',s.type]].filter(x=>x[2]).map(([label,mode])=>`<a href="${route(mode)}" target="${target}" rel="noopener noreferrer">${label}</a>`).join(' · ') : '';
        const compactAnimated = ['Animated button', 'Banner'].includes(s.style);
        const html = compactAnimated ? `<a href="${href}" target="${target}" rel="noopener noreferrer" style="display:inline-block;width:${width}px;max-width:100%;${floating}">${graphic(s).replace(' role="img"', ' style="display:block;width:100%;height:auto" role="img"')}</a>` : anchor;
        if (format === 'SVG') return svg;
        if (format === 'Markdown') return `[![${String(s.label).replace(/[\[\]\n]/g,'')}](./isitvegan-embed.svg)](${href})`;
        if (format === 'Iframe') return `<iframe src="${href}" title="${alt}" width="${width}" height="640" style="max-width:100%;border:0" allow="camera" loading="lazy"></iframe>`;
        if (format === 'JavaScript') return `<script>document.currentScript.insertAdjacentHTML('beforebegin',${JSON.stringify(html).replace(/</g,'\\u003c')});<\/script>`;
        return html;
    }
    function mount(root) {
        const options = (values) => values.map(v=>`<option>${escape(v)}</option>`).join('');
        const field = (key,label,type='text',extra='') => `<label>${label}<input data-embed-key="${key}" type="${type}" ${extra}></label>`;
        const select = (key,label,values) => `<label>${label}<select data-embed-key="${key}">${options(values)}</select></label>`;
        const check = (key,label) => `<label class="ive-check"><input type="checkbox" data-embed-key="${key}">${label}</label>`;
        root.innerHTML = `<section class="ive-studio"><div class="iv4-intro iv-workspace-head"><h1>Embed Studio<span>.</span></h1><p>Bring compassionate choices to your website. No frameworks required.</p></div><div class="ive-layout"><section class="ive-panel ive-preview-panel"><h2>Live preview</h2><div class="ive-preview" data-embed-preview></div></section><div class="ive-design ive-panel">${select('style','Choose design',styles)}<div class="ive-presets"><button data-embed-preset="dark">GoVegan</button><button data-embed-preset="green">Green</button><button data-embed-preset="light">Light</button><button data-embed-preset="transparent">Transparent</button><button data-embed-preset="reset">Reset</button></div></div><section class="ive-panel ive-custom-panel"><h2>Customize</h2>${field('label','Button label','text','maxlength="25"')}${field('headline','Headline','text','maxlength="34"')}<div class="ive-fields">${field('accent','Accent','color')}${field('background','Background','color')}${field('text','Text','color')}${field('border','Border','color')}${field('radius','Corner radius','number','min="0" max="40"')}${field('width','Width (px)','number','min="26" max="1000"')}${field('speed','Animation (seconds)','number','min="1" max="10" step="0.5"')}${field('glow','Glow','number','min="0" max="16"')}</div>${select('font','Typography',['system-ui','serif','monospace'])}${select('target','Open in',['_blank','_self'])}${select('action','Default workspace',['ingredients','barcode'])}${select('position','Floating position',['right','left'])}<div class="ive-fields">${check('animation','Animate')}${check('transparent','Transparent')}${check('logo','Show logo')}${check('scan','Scan action')}${check('upload','Upload action')}${check('type','Type action')}</div></section><section class="ive-panel ive-export-panel"><h2>Export</h2>${select('format','Format',['HTML','SVG','Markdown','Iframe','JavaScript'])}<details class="ive-code"><summary>View generated code</summary><textarea data-embed-code readonly aria-label="Generated embed code" rows="6"></textarea></details><div class="ive-presets"><button class="primary" data-embed-copy>Copy code</button><button data-embed-download>Download SVG</button></div><p data-embed-status role="status"></p><p class="ive-note">SVG files are portable graphics. Markdown requires hosting the downloaded SVG alongside your document. Iframes embed the full app; camera permissions depend on the host. Upload and typing links open the ingredient workspace.</p></section></div></section>`;
        const q = selector => root.querySelector(selector);
        const controls = [...root.querySelectorAll('[data-embed-key]')];
        function sync() { controls.forEach(el=>{const v=state[el.dataset.embedKey]; if(el.type==='checkbox')el.checked=v;else el.value=v;}); }
        function render() {
            const preview = q('[data-embed-preview]');
            preview.dataset.style = state.style;
            preview.innerHTML = graphic(state);
            const svg = preview.querySelector('svg');
            svg.style.width = number(state.width,26,1000)+'px';
            // Reset the outer SVG timeline after insertion, then explicitly start SMIL.
            // Do not reset on later frames: that would introduce a visible pause.
            if (state.animation) {
                svg.unpauseAnimations?.();
                svg.setCurrentTime?.(0);
                svg.querySelectorAll('animateTransform').forEach(animation => animation.beginElement?.());
            }
            q('[data-embed-code]').value = output(state,state.format);
        }
        controls.forEach(el=>el.addEventListener('input',()=>{state[el.dataset.embedKey]=el.type==='checkbox'?el.checked:el.value;if(el.dataset.embedKey==='style'){state.width=naturalWidth(state);sync();}render();}));
        root.querySelectorAll('[data-embed-preset]').forEach(b=>b.addEventListener('click',()=>{const p=b.dataset.embedPreset;if(p==='reset')Object.assign(state,defaults);else if(p==='light')Object.assign(state,{background:'#ffffff',text:'#17251a',accent:'#28743b',border:'#b9c8b9',transparent:false});else if(p==='green')Object.assign(state,{background:'#080e0b',text:'#ffffff',accent:'#baf477',border:'#52634e',transparent:false});else if(p==='dark')Object.assign(state,{background:defaults.background,text:defaults.text,accent:defaults.accent,border:defaults.border,radius:0,logo:false,transparent:false});else state.transparent=true;sync();render();}));
        q('[data-embed-copy]').onclick=async()=>{try{await navigator.clipboard.writeText(q('[data-embed-code]').value);q('[data-embed-status]').textContent='Copied.';}catch{q('.ive-code').open=true;q('[data-embed-code]').select();q('[data-embed-status]').textContent='Select and copy the code manually.';}};
        q('[data-embed-download]').onclick=()=>{const url=URL.createObjectURL(new Blob([graphic(state,true)],{type:'image/svg+xml'}));const a=document.createElement('a');a.href=url;a.download='isitvegan-embed.svg';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);};
        sync();render();
    }
    global.IVEmbedStudio = { mount, graphic, output, defaults };
})(globalThis);
