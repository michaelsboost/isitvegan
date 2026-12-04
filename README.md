<div align="center">

<a href="https://michaelsboost.com/isitvegan/">
  <img src="imgs/promo.png" alt="Is It Vegan? — Know what you choose." width="100%">
</a>

# Is It Vegan?

### Know what you choose.

**Scan. Discover. Understand.**

Free, open-source vegan product intelligence and customizable website embeds.<br>
No accounts. No subscriptions. Compassion in action.

<a href="https://michaelsboost.com/isitvegan/"><img alt="Launch app" src="https://img.shields.io/badge/LAUNCH_APP-C9FA83?style=for-the-badge&amp;logo=leaflet&amp;logoColor=142310"></a>
<a href="https://github.com/michaelsboost/isitvegan/releases"><img alt="Version 1.2.0" src="https://img.shields.io/badge/VERSION-1.2.0-237A57?style=for-the-badge"></a>
<a href="https://github.com/michaelsboost/isitvegan"><img alt="Source code" src="https://img.shields.io/badge/SOURCE_CODE-172820?style=for-the-badge&amp;logo=github&amp;logoColor=white"></a>
<a href="https://michaelsboost.com/donate/"><img alt="Support development" src="https://img.shields.io/badge/SUPPORT_DEVELOPMENT-172820?style=for-the-badge&amp;logo=githubsponsors&amp;logoColor=C9FA83"></a>

<br>

<img alt="Open source" src="https://img.shields.io/badge/Open_Source-Yes-237A57?style=flat-square">
<img alt="Client side" src="https://img.shields.io/badge/Architecture-Client--side-237A57?style=flat-square">
<img alt="Tailwind CSS Mod" src="https://img.shields.io/badge/Tailwind_CSS-Mod-172820?style=flat-square&amp;logo=tailwindcss">
<img alt="Alpine.js" src="https://img.shields.io/badge/Alpine.js-172820?style=flat-square&amp;logo=alpinedotjs">

[Features](#discover-more-guess-less) · [Embed Studio](#embed-studio) · [How it works](#how-it-works) · [Data sources](#data-sources) · [Contribute](#contributing)

</div>

---

## Compassion in action.

What goes into the products we use every day? Where do those ingredients come from? What evidence exists about animal testing, manufacturing and certification?

**Is It Vegan?** brings those questions together in one responsive workspace. Instead of reducing every product to a simple yes or no, it explains what is known, what is reported and what still needs verification.

No account required. No subscription. No proprietary assessment server.

## Discover more. Guess less.

<table>
<tr>
<td width="33%" valign="top"><h3>▥ Scan</h3>Read a barcode with your camera, upload a photo or enter a code.</td>
<td width="33%" valign="top"><h3>⌕ Discover</h3>Search products, scan ingredient labels or explore the ingredient atlas.</td>
<td width="33%" valign="top"><h3>◉ Understand</h3>Explore ingredients, animal testing, certification and food profiles.</td>
</tr>
<tr>
<td valign="top"><h3>⇄ Compare</h3>See two product assessments side by side.</td>
<td valign="top"><h3>♡ Collect</h3>Save products and revisit your discoveries.</td>
<td valign="top"><h3>↗ Share</h3>Help others make informed choices.</td>
</tr>
</table>

## Embed Studio

### Bring compassionate choices to your website.

**New in v1.2.0:** Create your own Is It Vegan? embed directly inside the app. No account, subscription, API key or additional framework is required to generate an embed.

[**Open Embed Studio →**](https://michaelsboost.com/isitvegan/#page=embed)

Inspired by the animated scanner on [GoVegan](https://michaelsboost.com/govegan/), Embed Studio brings portable SVG graphics and native SMIL animations to websites, blogs, advocacy resources and documentation.

| Design | Default size | Ideal for |
| :--- | :--- | :--- |
| Button | 184 × 44 | Navigation and calls to action |
| Badge | 156 × 26 | Documentation and compact links |
| Icon | 48 × 48 | Toolbars and minimal interfaces |
| Animated button | 218 × 54 | Compact, motion-led calls to action |
| Banner | 400 × 126 | Editorial content and resource pages |
| Animated card | 675 × 541 | The signature GoVegan scanner experience |
| Floating launcher | 166 × 48 | Persistent website shortcuts |

### Make it yours

- Live preview above the customization controls.
- GoVegan, Green, Light and Transparent presets, plus reset.
- Custom labels, headlines, accent, background, text and border colors.
- Adjustable width, corner radius, typography, animation duration and glow.
- Animation, transparency, logo and scanner-action controls where applicable.
- Same-tab or new-tab navigation, default scanner workspace and floating position.

### Embed in minutes

1. Open **Embed Studio** from the application menu.
2. Choose a design and customize its appearance.
3. Select an export format, then copy the code or download the SVG.
4. Add the result to your website or documentation.

| Format | Usage |
| :--- | :--- |
| HTML | Paste into an HTML-capable website; includes a self-contained SVG image or inline SVG. |
| SVG | Download or copy the portable vector graphic. |
| Markdown | Host the downloaded SVG alongside your document and use the generated linked image. |
| Iframe | Embed the full Is It Vegan? application rather than just a graphic. |
| JavaScript | Insert the generated HTML using a small script. |

The graphics do not require an external animation library. Native SVG/SMIL provides the scanning motion, with reduced-motion styling. The editor is integrated into the existing application navigation and retains customization state while navigating between sections in the same session.

**Compatibility:** Some CMS platforms restrict inline SVG, data URLs, scripts or iframes. A hosted SVG with a normal hyperlink is an alternative. SVG images do not inherit the host page's typography; available font choices use system font families. Iframes require appropriate camera permissions and a secure context. Upload and typing links open the ingredient workspace; file selection and camera access depend on browser permissions and user interaction. Floating positioning applies to HTML-based embeds, not standalone SVG or Markdown images.

## Evidence, not assumptions.

| 🟢 Vegan verified / reported | 🟡 Needs review | 🔴 Not vegan | ⚪ Unknown |
| :--- | :--- | :--- | :--- |
| Positive evidence; verified and reported status remain distinct. | Sourcing or evidence needs investigation. | Applicable negative evidence. | Insufficient information. |

Ingredient compatibility, certification and animal testing are assessed separately. A missing listing is not proof of animal testing or its absence.

## How it works

<div align="center">

**01 · CAPTURE**  
Barcode · Search · Ingredient label

↓

**02 · IDENTIFY**

</div>

| Product identified | Ingredient-only input |
| :---: | :---: |
| Retrieve and reconcile product records | Normalize label text without assuming product identity |
| ↓ | ↓ |
| Check ingredients, certification and testing evidence | Assess ingredients and source uncertainty |

<div align="center">

↓

**03 · EXPLAIN**  
Assessment · Evidence · Uncertainty

↓

**04 · EXPLORE**  
Compare · Save · Share

</div>

The assessment engine runs in your browser. Ingredient-only analysis cannot establish product certification. For the complete implementation guide, open **About & privacy → How it works · Technical guide** in the app.

## Product safety

Food assessments now include a discreet **Product safety** row alongside the other evidence tools. Opening it searches historical US FDA enforcement records for the selected product, using its name, brand and barcode variants.

| Research result | Meaning |
| --- | --- |
| Records returned | Possible historical research leads; verify the product and affected lot. |
| No records returned | No results from this query; not a guarantee of safety. |
| Unavailable | The source could not be checked. |

[Official FDA recall notices](https://www.fda.gov/safety/recalls-market-withdrawals-safety-alerts) · [openFDA enforcement API](https://open.fda.gov/apis/food/enforcement/)

Historical enforcement records are not a current recall alert service. This feature does not automatically warn of current recalls, confirm batch matches or alter vegan assessments. US food coverage only; internet access is required.

## Progressive Web App

Install from a supported browser or add to your home screen. The service worker caches the application shell, not live evidence API responses. The build refreshes the shell cache revision automatically. Live product, certification and recall research require connectivity.

## Data sources

<details>
<summary><b>Explore all API integrations and evidence limitations</b></summary>

The following integrations are implemented in the application. Availability depends on the providers, browser CORS policies and the completeness of their records.

| Provider | Role | API / reference |
| :--- | :--- | :--- |
| [Open Food Facts](https://world.openfoodfacts.org/) | Food records, ingredients, labels, nutrition | `/api/v3/product/{barcode}`; v2 fallback |
| [Open Beauty Facts](https://world.openbeautyfacts.org/) | Personal care products | `/api/v2/product/{barcode}` |
| [Open Products Facts](https://world.openproductsfacts.org/) | General merchandise | `/api/v2/product/{barcode}` |
| [Open Pet Food Facts](https://world.openpetfoodfacts.org/) | Pet food | `/api/v2/product/{barcode}` |
| [Facts search](https://search.openfoodfacts.org/search) | Product discovery | `/cgi/search.pl` and search service |
| [Facts taxonomies](https://static.openfoodfacts.org/data/taxonomies/ingredients.json) | Ingredient aliases and additives | `ingredients.json`, `additives.json` |
| [Veganify](https://frontendnet.work/veganify-api) | Product reports and PETA snapshot | `POST /v0/product/{barcode}`, `GET /v0/peta/crueltyfree` |
| [Vegan Inspector](https://vegan-inspector.app/docs/) | Product and ingredient reports | `GET /v0/products/{barcode}` |
| [Vegan Action](https://vegan.org/certified-products) | Certification listings and alerts | `/wp-json/wp/v2/vegan_products`, `/cert-alert` |
| [PETA](https://crueltyfree.peta.org/) | Brand identity and public testing statements | `/wp-json/wp/v2/company`, public profiles |
| [PubChem](https://pubchem.ncbi.nlm.nih.gov/) | Chemical identities and synonyms | `/rest/pug/compound/name/{name}/synonyms/JSON` |
| [Wikidata](https://www.wikidata.org/) | Entity and ownership research | `wbsearchentities`, `wbgetentities` |
| [Europe PMC](https://europepmc.org/) | Scientific literature discovery | `/webservices/rest/search` |

Vegan Action listings are matched by normalized product name, not barcode certification. PETA profile access can be restricted by CORS; older snapshots are not treated as fresh official confirmation. PubChem, Wikidata and literature searches provide research leads rather than automatic vegan proof.

[Vegan Society](https://www.vegansociety.com/the-vegan-trademark), [Leaping Bunny](https://www.leapingbunny.org/) and [Barnivore](https://www.barnivore.com/) are external references, not integrated certification APIs. News links open external searches rather than a verified news feed.

</details>

## Built for the open web.

<div align="center">

![JavaScript](https://img.shields.io/badge/JavaScript-183326?style=for-the-badge&logo=javascript&logoColor=C9FA83)
![HTML](https://img.shields.io/badge/HTML5-183326?style=for-the-badge&logo=html5&logoColor=C9FA83)
![CSS](https://img.shields.io/badge/CSS-183326?style=for-the-badge&logo=css&logoColor=C9FA83)
![Tailwind](https://img.shields.io/badge/TailwindCSSMod-183326?style=for-the-badge&logo=tailwindcss&logoColor=C9FA83)
![Alpine](https://img.shields.io/badge/Alpine.js-183326?style=for-the-badge&logo=alpinedotjs&logoColor=C9FA83)

</div>

| Technology | Purpose |
| :--- | :--- |
| [kodeWeave](https://michaelsboost.com/kodeWeave/go) | Browser-based development and project export |
| [TailwindCSSMod](https://github.com/michaelsboost/TailwindCSSMod) | Utility styling and browser development |
| [Alpine.js 3.14.1](https://alpinejs.dev/) | Lightweight declarative interface state |
| [ZXing Browser 0.1.5](https://github.com/zxing-js/browser) | Barcode decoding alongside native BarcodeDetector where available |
| [Tesseract.js 5.1.1](https://github.com/naptha/tesseract.js) | Local optical character recognition |
| Native browser APIs | Camera, networking, storage, navigation, sharing and optional translation |

### A note on TailwindCSSMod

TailwindCSSMod is a modification of Tailwind CSS by the developer of kodeWeave and Is It Vegan?, primarily intended for browser-based development. This project uses `tailwind-mod.min.js` with Preflight disabled. The separate [no-reset build](https://michaelsboost.com/TailwindCSSMod/tailwind-mod-noreset.min.js) can coexist with frameworks such as Pico CSS.

The [kodeWeave export implementation](https://github.com/michaelsboost/kodeWeave/blob/644521987bb4dd0afa5bc6944030a499fe914f1f/go/src/App.js) detects TailwindCSSMod library URL prefixes using `twFound` when assembling exported scripts; the ZIP exporter also generates package metadata. This concerns development and export, not assessment logic.

## Development

<details>
<summary><b>Developer setup, source map and implementation notes</b></summary>

Clone the repository:

```bash
git clone https://github.com/michaelsboost/isitvegan.git
cd isitvegan
```

For the kodeWeave workflow, import the project JSON into [kodeWeave](https://michaelsboost.com/kodeWeave/go), edit the HTML, CSS and JavaScript panels, then preview and export. For an exported static site, follow the build scripts in its package metadata if present. Serve the built files through a local HTTP server rather than opening them directly from disk; camera access requires HTTPS or a supported localhost secure context.

### Source map

| Area | Entry points to explore |
| :--- | :--- |
| Interface | `render()`, `resultView8()`, `discoveryIngredient()` |
| Embed Studio | `src/embed-studio.js`, `src/embed-studio.css`; runtime `dist/embed-studio.js` |
| Certification | `vaDirectory20()`, `vaMatch11()`, `vaConfirmed11()` |
| Animal testing | `testingRC()` |
| Research and ownership | `research13()`, `ownership19()` |
| Reviewed evidence | `match14()` |
| Nutrition | `nutritionRC2()`, `nutrientRowsRC2()` |

The documented source includes successive function wrappers; inspect final definitions before changing behavior. An optional `data/evidence.json` registry supports schema 1 and reviewed, scoped records with HTTPS sources. It is not required for the app to run or guaranteed to be deployed.

</details>

### Build and preview

```bash
npm install
npm run build
npm run serve
```

On Android with Termux, use `bash build-termux.sh` to build in the supported private-storage workflow.

## Privacy by design

Camera images are processed locally for barcode decoding and OCR. Language assets may be downloaded as needed. Product and reference queries are sent to external providers, and optional translation may transmit text to a translation service. History and saved discoveries are stored on the device. No account is required.

## Contributing

Contributions are welcome, whether you are learning to code or have years of experience.

- Improve ingredient rules, multilingual aliases and material classification with reliable sources.
- Improve API integrations, error handling, accessibility and responsive design.
- Report incorrect assessments with product identity, current packaging and supporting evidence.
- Test barcode, OCR, search, navigation, comparison and sharing on mobile and desktop.
- Test all seven embed designs, export formats, animation startup and reduced-motion behavior on host websites.
- Keep provider attribution intact and distinguish unknown evidence from negative evidence.

Open an [issue](https://github.com/michaelsboost/isitvegan/issues) or submit a pull request with a focused change, explanation and relevant test cases. Avoid committing personal scan history, credentials or private information.

## Attribution & limitations

Open Food Facts database content is available under the [Open Database License (ODbL)](https://world.openfoodfacts.org/terms-of-use). Other providers retain their respective data and software terms. Third-party data is not automatically covered by the project's source-code license. See the repository license for the software's applicable terms.

Product formulations, suppliers and certifications can change. Nutrition and environmental metrics are separate from vegan status; ingredient charts count entries, not ingredient mass. Always check current packaging and manufacturer information when evidence is incomplete. This app is an educational tool, not a certification authority or allergy-safety guarantee.

---

<div align="center">

### Free. Open source. Compassion in action.

Veganism seeks to avoid the exploitation of non-human animals as far as possible and practicable.

[Launch Is It Vegan?](https://michaelsboost.com/isitvegan/) · [Learn with GoVegan](https://michaelsboost.com/govegan/) · [Support development](https://michaelsboost.com/donate/)

Created by [michaelsboost](https://michaelsboost.com/) with [kodeWeave](https://michaelsboost.com/kodeWeave/go).

</div>
