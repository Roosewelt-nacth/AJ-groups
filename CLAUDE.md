# CLAUDE.md: AJ GROUPS websites (handoff and working notes)

Read this first. It records where the project stands, how it is built, the decisions already made, and what is still open, so a new Claude Code session (or a new account) can carry on without the old conversation.

Last updated: 1 Dec 2026.

## What this is
The websites for **AJ GROUPS**, founded and led by **Allwyn**. A group of small businesses, each with its own site, all in one repo.

- Static HTML, CSS and vanilla JavaScript. **No build step.**
- **Official site:** `https://ajgroups.co/` (domain bought at Cloudflare; DNS records set to DNS-only, four GitHub A records plus a www CNAME; fallback address `https://ajgroups2026.github.io/AJ-groups/`) (GitHub Pages, branch `main`, repo root), repo `https://github.com/AjGroups2026/AJ-groups`. Git remote name: `official`.
- **Testing copy:** `https://roosewelt-nacth.github.io/AJ-groups/`, repo `https://github.com/Roosewelt-nacth/AJ-groups` (remote `origin`). Try changes here first, then push the same `main` to `official`. Sign-in is through `gh auth login` for each account; never share or store passwords here.
- Both repos are public. Anything committed is public, so **never commit secrets, access codes, personal phone numbers or customer data.** (The one business WhatsApp number above is public by the owner's choice.)
- Target launch: **22 Nov 2026** (AJ GROUPS, Fovo, Alven first; Bun Bun was moved to "upcoming" on 22 Nov). Do not publish this date on the sites until Allwyn approves it.

## Folder map
| Folder | What it is |
|---|---|
| `/` (`index.html`, `main.js`) | The AJ GROUPS home page, served at the domain root (`https://ajgroups.co/`): a swipe deck of 15 chapters (home, about, founder, founder note, vision, ventures, each of the eight brands, contact) |
| `aj-groups/` | Only a redirect to `/`, kept so old links still work |
| `alven/` | Alven Studio (marketing) |
| `fovo/` | House of Fovo (photography). `draft-mac/` is an unused earlier version |
| `bunbun/` | Bun Bun Bakes (bakery). The most developed site. See below |
| `bunbun/baker/` | Baker dashboard (installable web app, hidden from search) |
| `clothing/` | Atelier. Not linked yet and hidden from search |
| `assets/` | Shared `motion.js`, `vt.js` (?v=10), `vt.css`, `menu.css/js`, `send.js` (form sender), `fonts.css` plus `fonts/` (self-hosted Inter and Instrument Serif), `legal.css`, and images (`ventures/` holds the venture card photos as WebP) |
| `privacy/`, `terms/` | Privacy Policy and Terms and Conditions pages |
| `server/` | `worker.js` (Cloudflare Worker for orders) and `SETUP.md` (plain-language setup) |
| `tools/` | Helper scripts (`prep_photos.py` prepares menu photos) |
| `client/` | Scratch and review files, not part of the public site |
| `reels/` | Testing repo only. Marketing reels (`video/`: laptop, iPad and ventures MP4s with soundtrack, poster PNG) and their sources, soundtrack script and render tools. See `reels/README.md`. Hidden from search |

Older drafts live outside the repo in `AJ-Groups-Drafts` (next to this folder on the original computer). They are not needed to continue.

## Run and check locally
```bash
python -m http.server 5173
```
Open http://localhost:5173. There is no build, lint or test suite. Quick syntax check for a module: `node --input-type=module --check < file.js`.

Phone testing: the preview's "mobile" emulation can crop screenshots and mislead. Use a 375 px wide iframe page and scroll with `scrollTo`, or open the site on a real phone via the computer's Wi-Fi address.

## Deploy
Commit to `main` and push. GitHub Pages updates in about one to two minutes. Git identity on the original machine: user `Roosewelt-nacth`.

Browsers cache modules by query string. When you change a JS file in `bunbun/`, **bump its `?v=` number** where it is imported (currently `main.js?v=53`, `menu.js?v=15`, `store.js?v=2`, `tracker.js?v=4`, `pay.js?v=1`, `extras.js?v=2`, `desserts.js?v=13`). `assets/vt.js` is at `?v=6`.

## Bun Bun Bakes (bunbun/)
Files: `index.html` (page and CSS), `main.js` (studio, snow, order form), `desserts.js` (procedural 3D desserts, three.js 0.170.0 via importmap), `menu.js` (all editable business data), `extras.js`, `tracker.js`, `pay.js`, `store.js`.

**Edit business data in `menu.js`:** `MENU`, `XMAS` and `XMAS_CAT` (Christmas range, `demo:true`), `DELIVERY` (radius, fees, cutoff, slots), `TRACKER`, `PAYMENT`, `BACKEND`. Prices, batches, dates and alcohol wording are **sample data** until Allwyn confirms them.

**Features built:** 3D cake and dessert studio; December Christmas look (automatic 1 to 26 Dec, force with `?xmas=1`, disable with `?xmas=0`; three themes: Plum and Gold, Holly and Berry, Snow and Rum); layered snow that settles on objects and sheds on scroll (`?snow=0` disables); glass UI over a blurred backdrop; live cake message styles, share link and card, delivery map with ETA, saved dates with countdowns; order form with a delivery slot; seven-stage order tracker; "Pay now" step.

### Order flow: two modes
- **Demo mode** (`BACKEND.url` is empty, the current state): orders are stored in the customer's own browser (`localStorage`). **The bakery receives nothing.** The baker page only shows orders placed on the same device.
- **Remote mode:** set `BACKEND = { url: 'https://<worker-address>' }` in `menu.js`. Orders go to a Cloudflare Worker with KV storage. The baker reads them at `/bunbun/baker/` with a secret access code.

### Payments (free flow, by design)
UPI deep link (`upi://pay?...` with the order number in the note) or a payment link, a customer tap "I've paid", then **the baker confirms** after the money shows in their own UPI or bank app. This is not foolproof and the site cannot know on its own whether money arrived. Fill `PAYMENT` in `menu.js` (`upiId` or `link`, `payeeName`, `depositPercent`). Automatic UPI checking (an Android notification reader) was discussed and deferred.

### Security model (do not weaken)
- Baker list, update and delete need the access code (at least 12 characters); 8 wrong tries lock an address out for 15 minutes.
- Orders only accepted from `ALLOW_ORIGIN` (the website address). Must be set to the real domain when it exists.
- A customer sees their own order status only through a private per-order token kept on their device. Order numbers alone are not enough.
- Customer text is escaped on the baker page; CSV export defuses spreadsheet formulas; orders auto-delete after 180 days; baker can delete any order.
- **Never ask for, receive or store the access code, bank details, UPI credentials, gateway keys or Telegram tokens.** Allwyn enters them himself in the Cloudflare dashboard. The worker address itself is not secret.
- `server/SETUP.md` has the full free setup (Cloudflare KV namespace `bunbun-orders`, binding `ORDERS`, secret `BAKER_CODE`, variable `ALLOW_ORIGIN`, optional Telegram alerts).

## Site-wide behaviour
- Phone bottom nav (`.mo-dock`) and the header hide on scroll down and return on scroll up, on every site (`assets/vt.js`).
- `robots.txt` hides `/bunbun/baker/` and the clothing site from search.
- Forms on the other sites are demos until a form service is connected.

## Decisions already made
- Quiet, premium look. The Bun Bun hero is the **logo** (a decorated hero and a plum-cake hero were both rejected as childish or wrong).
- Free tools only for now (GitHub Pages, Cloudflare free plan, UPI).
- Domain: Allwyn agreed to create a domain. `ajgroups.com`, `ajgroups.in`, `ajgroups.co.in`, `aj-groups.com` and `ajgroup.in` are **already registered by others** (checked 16 Nov 2026). Looked available then (confirm at a registrar): `ajgroupsindia.in`, `ajgroupsindia.com`, `ajcircle.in`, `ajcircle.com`, `aj-groups.in`, `ajgroupsofficial.in`. Preferred: `ajgroupsindia.in`, or a rename such as `ajcircle`.
- Email: start with Zoho Mail free plan (up to 5 mailboxes); Google Workspace Base is the upgrade (about 99 rupees per user per month before GST, per Google's page; other figures were from resellers and unverified).
- Gift hampers for Bun Bun: planned, not built. Three tiers (Petite, Classic with plum cake, Grand), a build-your-own option, a corporate enquiry form, aim for 40 to 50 percent cost, FSSAI and alcohol labelling checked, an alcohol-free option. Waiting on Allwyn's ideas, costs and capacity.
- Mobile "swipe card" redesign for the group page (dark glass card stack with a stats row, tag chip, ✓/✕ actions, floating pill nav) was **prototyped and then reverted by request** to keep the page simple. The prototype is not in the repo. If it is wanted again, rebuild it as a separate mobile-only layout and do not show internal facts such as the launch date or chapter count as "stats".

## Added 19 Nov 2026
- **Group page order:** Home, About, Meet the founder, A note from the founder, Vision, Ventures, then Bun Bun Cafe, Alven Studio, House of Fovo, AJ Little Wonder World, Clothing Brand, AJ Software Solutions, Online Course, Digital Products, Contact. Every venture card jumps to that brand's own slide; no slide links out to a brand site any more (Bun Bun's link was removed on 22 Nov, see below). The others show "Coming soon" until they launch. Slide numbers in `data-go` match the slide order in `index.html`, so renumber them if slides move.
- **Forms** (group contact, Alven brief, Fovo booking) send by e-mail to `ajgroups.official2026@gmail.com` through FormSubmit (`assets/send.js`). The address must confirm the one-time activation e-mail from FormSubmit before messages arrive. Bun Bun orders use their own system (see Order flow).
- **Legal:** `privacy/` and `terms/` pages, a footer on the contact slide and on every brand page, `THIRD-PARTY.md` (licence check), `sitemap.xml`.
- **Social and contact:** Instagram `https://www.instagram.com/aj_dynamics_software_sol/?hl=en`, Facebook `https://www.facebook.com/share/1C9cMXEbwd/`, and WhatsApp (+91 88078 93624, owner-approved for public use; the contact form has a "Chat on WhatsApp" button that pre-fills the message). These are in the group page footer, contact form, structured data and the legal pages, and deliberately not in the shortened phone menu.
- **Speed:** venture photos are WebP (about 190 KB in total), Inter and Instrument Serif are self-hosted on the group page, three.js loads the minified build with a preload.
- **Size check:** open `/?audit=1`; the page title then reports overlaps for that screen size (checked 320 to 1920 wide plus landscape phones).
- **Still to do:** founder photo (the slide has a monogram placeholder, put `<img>` inside `.fphoto`), names to confirm (Bun Bun Cafe on the group page against Bun Bun Bakes on the Bun Bun site), lawyer review of the legal pages.

## Rebrand, 20 Nov 2026 (AJ GROUPS identity)
- **Logo kit** (from Allwyn, "AJ Dynamics rebranding.zip"): a calligraphic A and J monogram with a looping tail, a serif wordmark "AJ GROUPS" and the tagline **"INFINITE POSSIBILITIES"**. Two colourways: **beige** (a cream-to-gold gradient, for dark backgrounds) and **blue** (flat navy `#2d3041`, for light backgrounds). Lock-ups supplied: horizontal, compact, stacked, wordmark, and the monogram alone ("secondary logo").
- **Web files** are in `assets/brand/` (WebP): `logo-horizontal-gold|navy`, `logo-mark-gold|navy`, `logo-stacked-gold|navy`, plus `app-icon-512.png`. `assets/favicon-32.png`, `favicon.svg` (a PNG embedded in an SVG), `apple-touch-icon.png` and `og-aj-groups.png` (share image) were rebuilt from the monogram and the stacked lock-up. Rebuild script lived outside the repo; originals are in the zip.
- **Header logo** (`index.html`, `.mark`): two stacked images, gold and navy. `main.js` sets `--lw` (1 on dark pages, 0 on light ones) and the CSS crossfades them, so the logo follows the chapter and the dark/light theme. Size is `1.3em` of `--ms` (40px on the home chapter, 24px elsewhere; 20px in the phone bar). Privacy and terms pages use the gold logo on their navy field.
- **Tagline:** the home card and the share text now say "Infinite possibilities" (it was "Limitless possibilities") to match the logo. Revert if Allwyn prefers the old line.
- **Do not use** the "Compact lock-up (blue)": it reads "Software Solutions" and belongs to AJ Software Solutions, not the group.
- Sub-brand sites (Bun Bun, Alven, Fovo, Atelier) keep their own looks; they only pick up the new favicon through the shared files.
- **The orb is now the logo (3D).** Shape id `9` in the `shape()` function of the shader is the AJ monogram as a rounded 3D slab. `assets/brand/logo-silhouette.png` (white logo on black, 1024px) is turned into a signed-distance texture once on load (`main.js`, block just above `const frag`; about 50 to 250 ms), and the shader extrudes it (depth `h`, edge rounding `r`, stroke weight offset `.032`). Until the texture is ready the shape is the plain orb. It is used on the Home, Our story and Vision chapters (the `s: 9` entries in `CH`). **Ventures keeps the plain orb** (`s: 0`) because the cards and headline sit on top of it. Glass absorption is multiplied for this shape (3.3, or eased to 1.4 in dark theme on chapters that have a dark-theme glass setting) because the slab is thinner than the sphere and needed more to stay gold rather than copper. Gold glass on dark pages, navy glass on light ones follows the existing tint settings.
- `main.js` was at `?v=85` after the rebrand; it is now `?v=88`. Bump it whenever `main.js` changes.

## Speed work, 23 Nov 2026
- **Measured on the live site** (fast desktop connection): first byte 0.14 s, page loaded 0.7 s, about 520 KB in 21 requests, so the network is not the bottleneck. The delay people feel is start-up work on the phone or laptop itself.
- **The two 3D logo shapes** (`buildLogoSDF` in `main.js`) are now built in a Web Worker (`assets/sdf-worker.js`) instead of on the main thread (about 225 ms on a fast desktop, over a second on a phone). The old main-thread builder stays as `buildLogoSDFMain`, the automatic fallback. `assets/brand/logo-silhouette-512.png` is the 512 px mask. The Bun Bun mark is built 4 s after load, not at start.
- **The shader compiles in the background** (`renderer.compileAsync`); drawing starts when it finishes, or after 3 s at most. The opening waits for the logo texture (1.5 s at most) so the orb never pops from sphere to logo.
- **Venture photos** use `data-src`; `loadVenturePhotos()` fills them in 1.8 s after the opening starts, or at the first touch, key or scroll. Header logos were reduced from 900 px to 560 px wide.
- The opening is about 25 % quicker (`app` speed 0.5, card at 0.7 s, buttons at 1.35 s).
- `performance.mark('aj-logo')` and `('aj-ready')` exist; read them with `performance.getEntriesByType('mark')`.
- **Not done (needs Allwyn's Cloudflare login):** GitHub Pages sends every file with `Cache-Control: max-age=600` and gzip only. Turning the DNS records orange (proxied) with SSL mode "Full" would add Brotli, HTTP/3 and a long browser cache for `/assets/*` through a Cache Rule. Keep HTML on a short cache so updates still appear within minutes.

## Bun Bun Cafe rebrand and more speed work, 23 Nov 2026
- **Brand kit** (from Allwyn, "BUN BUN rebranding.zip"): palette **green `#4a442c`** and **cream `#f8f2e4`**; a rounded "BunBun" wordmark (primary logo) and the "U n" mark (secondary logo), each in cream and green. The venture is now called **Bun Bun Cafe** everywhere on its own page (it used to say Bun Bun Bakes).
- **`bunbun/index.html`:** two looks only, **Cream** (`data-theme="a"`: cream page, green text) and **Green** (`data-theme="b"`: green page, cream text). The old Periwinkle, Midnight and Buttercream looks are gone, and a saved old theme falls back to Cream. The December themes (Plum and Gold, Holly and Berry, Snow and Rum) are **unchanged**; they switch on automatically from 1 Dec. All other blue and navy colours in the page, the packaging boxes and the Christmas card were mapped to green and cream.
- **Logos** are used as CSS masks, so one file takes any colour: `assets/bunbun/logo-word.png` (primary, 800 px) and `logo-mark.png` (secondary, 480 px). `assets/bunbun/logo-silhouette.png` (the 3D shape on the home page) was rebuilt from the new mark, same footprint as before. Bun Bun has its own `bunbun/favicon-32.png` and `bunbun/apple-touch-icon.png` (cream mark on green).
- **Still closed:** the Bun Bun page keeps its `noindex` and redirects visitors to the home page until launch. **To review it, open `/bunbun/?preview`** (the redirect is skipped when the address contains `preview`).
- `bunbun/main.js` is at `?v=54`, `menu.js` `?v=16`, `extras.js` `?v=3`; `assets/vt.js` is at `?v=11`.
- **Resolution governor fixed** (`main.js`): it used to ignore every frame slower than 20 fps, so the slowest phones were never given lower quality. It now reads the real frame time, starts after 1.2 s, and drops resolution faster on very slow devices.
- **`/?perf=1`** shows a small box with live frames per second, the render resolution and the time to ready. Ask for a photo of it when a phone feels slow.
- The small glass chips on the venture cards no longer use `backdrop-filter` (16 fewer blur layers on that slide).

## Bun Bun Cafe: short menu and a quiet page, 23 Nov 2026 (testing repo first)
- **Menu cut to five dishes** in `bunbun/menu.js`: Classic New York and Biscoff cheesecake, Classic Fudge and Salted Caramel brownie, Caramel Pudding. The full list is kept as `MENU_FULL`; `ON_MENU` (a set of ids) chooses what shows. Add an id to bring a dish back.
- **Cake studio is birthday only**, with Tiers, Finish, Sponge, Buttercream, Message, Quantity and Delivery. Occasion, Drip, Decoration and the Decorate/Clear/Surprise buttons are hidden (`hidden` attribute, code untouched). The cake starts plain (no strawberries or berries).
- **Hidden sections** (markup kept, `hidden` attribute): Occasions, Plan it early (save a date) and The bakers (it was only placeholder text). Shown: hero, Cake studio, Menu, Packaging, How it works, Order. Remove the `hidden` attributes to bring any back.
- **No automatic December look** any more; the Christmas pages still open with `?xmas=1`.
- **Packaging mockups** (`assets/bunbun/pack-*.jpg`) were recoloured from periwinkle and navy to cream with green marks (blue pixels mapped through a green-to-cream gradient). The unrecoloured originals are in git history.
- Hero: "Design a birthday cake" and "See the menu". `bunbun/index.html` loads `main.js?v=55`, and `main.js` loads `menu.js?v=17`.

## 3D look and speed, 24 Nov 2026 (testing repo first)
- **Logo glass:** the landing logo used fully clear glass (`fe.z = 1`), which looks silver on a thin slab; it is now part-solid (`fe.z = .55`) so it reads as champagne gold. The dark-theme glass on the light chapters (`absD`) was shifted from copper to gold, and the Bun Bun mark is cream glass to match its rebrand.
- **Drawing less:** with reduced motion the 3D view is only redrawn when something changes; on a device that is still under 30 fps at the lowest resolution the view is drawn every other frame (`half`, test with `?half=1`). `?perf=1` shows the live numbers.
- **Service worker** (`sw.js`, registered on the home page over HTTPS only; test locally with `?sw=1`): pages come from the network first, so updates show at once; files with a `?v=` number, fonts and three.js are reused from the device; other files are shown from the device and refreshed in the background. A second visit downloads almost nothing. **Always bump `?v=` when a script or stylesheet changes.** The baker dashboard keeps its own worker. To switch caching off for everyone, publish a `sw.js` that unregisters itself. The privacy policy mentions the on-device copy.

## Open items (waiting on people, not on code)
1. **Allwyn:** pick and buy the domain in his own registrar account, turn on two-step login, set up email. Then the site needs: a `CNAME` file, the Pages custom domain with HTTPS, canonical links, `sitemap.xml`, and `ALLOW_ORIGIN` set to the new domain.
2. **Allwyn:** deploy the Cloudflare backend per `server/SETUP.md` and send the **worker address** (not the code). Then set `BACKEND.url` in `bunbun/menu.js`, bump `?v=`, push.
3. **Allwyn:** a UPI id or payment link for `PAYMENT`.
4. Real content: prices, batches, dates, alcohol wording, photos, hot-drinks menu, founder story and portrait, real contact form backend.
5. Later: AJ Softwares and AJ Little World pages, privacy and terms pages, favicon and share image, the possible "bakery ordering kit" product with Bun Bun as the pilot.
6. **Not yet verified:** a run on a real iPhone and Android, and the Clothing page's phone dock.

## How to continue from a new account
1. Install Git, Python 3 and Claude Code. Sign in to the new account.
2. Sign in to GitHub as a user with **write access** to `Roosewelt-nacth/AJ-groups` (ask the owner to add the new account as a collaborator, or fork it), then:
   ```bash
   git clone https://github.com/Roosewelt-nacth/AJ-groups.git
   cd AJ-groups
   python -m http.server 5173
   ```
3. Open the folder in Claude Code. It reads this file automatically. A good first message: "Read CLAUDE.md and tell me where we are and what is waiting on Allwyn."
4. Claude's saved memory does **not** move between accounts, so this file is the memory. Keep it updated when decisions change.
5. Set the git identity on the new machine (`git config user.name` and `user.email`) and check pushes work before relying on them.

## Working preferences (from the owner)
- Show a local preview before anything is pushed. Push only when asked.
- Keep it simple and premium. Avoid childish or cluttered decoration.
- Check every page and every screen size (phone included) before calling work done.
- Say plainly what was not verified. Prefer free options and explain costs in plain words.

## Changes, 21 to 22 Nov 2026
**Home page (`index.html`, `main.js`, now `main.js?v=88`)**
- **Hero headline** and page/share title: "Diverse ventures, one vision" (was "One-stop solution"). The JSON-LD slogan matches.
- **Landing intro:** an inline script in `<head>` sets `--bg0` from the saved or system theme so the first frame does not flash; the hero stop never gets the frosted `.peek` blur (it used to blur the 3D logo for the first two seconds); the "01 / 15" counter and "Swipe to explore" fade in last (`html.ready:not(.settled)`, `settled` is added 4.5 s after `ready`). On phones the logo sits in `LY.zone0`, the space between the page counter and the hero card (falls back to the normal zone if there is less than about 80 px).
- **Phone menu:** only About us, The founder, Vision and mission, Our ventures, Contact, then "© 2026 AJ GROUPS · Terms". Bun Bun, Instagram and Privacy were removed from the menu on request; the page footers still link Privacy, Terms and Instagram.
- **Founder card** is in Allwyn's first person (three short paragraphs starting "My journey began in 2022 with AJ Dynamics"). The button still says "A note from him" and the note slide is titled "In his words"; change them if Allwyn wants first person there too.
- **Ventures chapter:** smaller headline on phones (about 26 px at 390 wide) and laptops (about 58 px at 1440×900); phone cards are equal (photo on top, name in a bar below, category hidden); laptop cards start every glass panel at the same line and show number, name and category only. Heading text-shadows were removed everywhere (they drew dark boxes behind the word masks); laptops use a soft `drop-shadow` on headings instead. "distinct identities" uses a brighter gold (`#e3c48f`).
- **Small screens:** the founder's note quote shrinks on phones shorter than 700 px so its button stays inside the card; the founder chapter text is smaller on laptops shorter than 800 px.

**Bun Bun (closed as upcoming)**
- Venture card and chapter say "Coming soon" (card class `vc soon`, chapter button is a disabled `span.enter`). No link to `/bunbun/` remains on the home page, in the 404 page or in `sitemap.xml`.
- `bunbun/index.html` has `noindex` and redirects to the home page. Delete those two lines at the top of the file (and restore the links) to reopen it. The Bun Bun code is untouched otherwise.
- Card photo `assets/ventures/bun.webp` is cookie dough in an oven, supplied by the client (credit line updated).
- The chapter's 3D object is **shape 10**: the Bun Bun mark (`assets/bunbun/logo-silhouette.png`, made from `assets/bunbun/logo-mark.png`) turned into a second SDF texture (`uLogo2`) by `buildLogoSDF()`, same slab treatment as the AJ logo (shape 9). `kLogo` absorption applies to both.

**Checking tools**
- `?audit` puts a layout report in the tab title for the current screen size. Known, accepted results: on laptops "5: text over orb" (the ventures grid sits over the centred orb by design); on phones "1: headline off sides; panel off/under dots" (measured mid-transition, the About chapter is fine once settled).
- `?s=<chapter>&t=3` pins a chapter (0 to 14) with a fixed time, for screenshots.
- Checked on 22 Nov in headless Chrome at 360×640, 375×667, 390×844, 414×896, 768×1024, 844×390, 1024×768, 1280×720, 1440×900 and 1920×1080, light and dark; every page loads without script errors, broken images or dead links. **Not yet checked on a real phone.**

**Reels (testing repo only, `reels/`)**
- `reels/video/`: `AJ-Groups-Reel-Laptop.mp4` and `AJ-Groups-Reel-iPad.mp4` (20 s), `AJ-Groups-Reel-Ventures.mp4` (25 s), all 1080×1920 with original synthesised soundtracks, and `AJ-Groups-Signal-Poster.png`. Made for Allwyn to review and share.
- Sources, frozen site copies, the soundtrack script (`reels/audio/score.py`) and the stepped-clock recorder (`reels/rec/rec.cjs`) are alongside; `reels/README.md` explains preview, re-render and adding the sound. `/reels/` is disallowed in `robots.txt`. The official repo does not carry the reels.
- The videos were rendered on 20 to 21 Nov, so they still show "One-stop solution" and Bun Bun as open. Re-render if they must match the current site.

## Bun Bun Cafe rebuilt as an eight-page site, 24 Nov 2026 (testing repo first)
- Built from Allwyn's brief: Home, About Us, Our Menu, Custom Cakes, Seasonal Specials, Our Brand, How to Order, Contact Us (`bunbun/`, `bunbun/about/`, `menu/`, `custom-cakes/`, `seasonal/`, `brand/`, `how-to-order/`, `contact/`). Shared look in `bunbun/site.css`, shared header, footer, product cards and ordering in `bunbun/site.js`.
- **Edit business details at the top of `bunbun/site.js` (`BUNBUN`)**: WhatsApp number (AJ GROUPS number for now, by request), Instagram link (null until shared), FSSAI number (null), menu items, prices, sizes, photos, featured items, seasonal cakes. Anything null shows as "to be confirmed".
- **Ordering is WhatsApp only** (plus an Instagram link): every Order Now opens a short form (product, quantity, preferred date, requirements) and then WhatsApp with the message filled in. Custom cakes enforce 2 days' notice. No cart, payment, tracking, pincode check or cake studio, as the brief asks.
- Founder is **Monisha Janet** (Founder and Certified Baker); the Bun Bun name is credited to Allwyn Jerold; family support is mentioned. Do not present Allwyn as founder.
- Footer says "by AJ GROUPS" (not "part of AJ GROUPS") and uses the page colour.
- The old one-page site (cake studio, order tracker, pay step) is in git history before this change; its JS files (`main.js`, `menu.js`, `desserts.js`, `extras.js`, `tracker.js`, `pay.js`, `store.js`) are no longer loaded. `bunbun/baker/` is untouched.
- Every page keeps `noindex` and the redirect unless the address has `?preview`; `site.js` carries `?preview` on internal links.
- Waiting on: menu, seasonal menu, cake menu (from Allwyn), FSSAI number, Instagram link, Bun Bun's own WhatsApp number, product and founder photos.

## Bun Bun home: standard entry and Christmas entry, 24 Nov 2026
- **Standard entry (all year, the "official" look):** the Bun Bun logo centred (mark and wordmark), one line, Explore Our Menu and Order Now (`section.lg.only-std` in `bunbun/index.html`).
- **Christmas entry (until the end of 1 Jan 2027):** the editorial plum cake hero, the scrolling plum cake story and the home Christmas section (`.only-season`). A small script in `<head>` adds `html.season` while the date is before 2 Jan 2027, so the site switches back to the logo entry by itself. Review either with `?season=1` or `?season=0`.
- Next season: change the date in that script and the seasonal content; the Seasonal Specials page stays all year.

## Bun Bun as one scrolling page, restructured 24 Nov 2026 (testing repo first)
- **One page, chapters in this order:** `#home` (the original logo entry, then a short intro and four highlights), `#about`, `#menu`, `#seasonal` (Advent, in season only), `#contact` (Contact Us). Nav labels: Home, About, Menu, Seasonal, Contact Us; the header logo is the mark only. The old page addresses (`about/`, `menu/`, `custom-cakes/`, `seasonal/`, `brand/`, `how-to-order/`, `contact/`) are small redirect stubs to their chapter. The old `#order` anchor maps to `#contact`.
- **Chapters alternate cream and green** (script adds `.alt` to every second visible chapter; the footer closes the pattern). The Cream/Green switch flips the pair. A slim chapter index with a progress line shows on laptops.
- **Ordering is WhatsApp only, no form.** Header "Order Now" jumps to the menu. Every menu row has an Order button that opens WhatsApp with the item (and the chosen size) already written, plus "Date needed ______ (I know orders need 2 days' notice)". The hamper card builds its message from size, ticked items and a card message.
- **Menu:** one compact panel per category with all its children (Brownies, Waffles, Desserts, Cakes). Cakes shows "Menu coming soon" and an "Ask about a customised cake" link (customised cakes are mentioned here, there is no separate page). No sizes, prices or "illustrative" labels. Cakes sold by weight get a Half kg / 1 kg choice (`sizes` in `BUNBUN`).
- **Seasonal (Advent, until the end of 1 Jan 2027):** four candles lit by date (the Advent Sundays 29 Nov, 6, 13, 20 Dec), a days-to-Christmas count, the two full plum cakes (Half kg / 1 kg) and a Christmas Hamper builder (sizes Petite, Classic, Grand; tick what goes inside; card message). The chapter, its nav item and the landing "Seasonal menu" button disappear by themselves after the season; the landing button then becomes "Order Now". Review either way with `?season=1` / `?season=0`; `?lit=0..4` forces the candles.
- **The 2-day notice** is a bold strip ("Plan ahead. Celebrate better. Please order at least 2 days before your date.") on Menu, Seasonal and Contact, and is written into every WhatsApp message.
- **Business details to edit** are at the top of `bunbun/site.js` (`BUNBUN`): WhatsApp number (AJ GROUPS number for now), Instagram (set), FSSAI number (null), location (null, to come from AJ GROUPS), menu items, seasonal items, hamper options.
- **Removed on request:** nav wordmark, Custom Cakes chapter, How to Order, brand identity and packaging (and their image files), founder photo, the Allwyn Jerold name credit, the order sheet, size and price rows, the plum cake scroll story, the blade wipe and the next/previous links. Founder is Monisha Janet, "Founder & Certified Baker".
- **Waiting on:** FSSAI number, location text, Instagram link, cake menu, hamper contents and a hamper photo, whole-cake photos at full size (the current whole-cake images are small crops, fine at card size).

## Bun Bun type and headings, 25 Nov 2026
- **Fonts:** Fraunces (a soft, warm serif; `SOFT` 100) for headings, DM Sans (round and friendly, echoes the BunBun wordmark) for text and buttons. The second half of each heading is italic and greyed. Loaded from Google Fonts in `bunbun/index.html`. Jost and Inter are no longer used on the Bun Bun page.
- Chapter titles are large (up to about 104 px) with a bold label above; the small mark before labels, the Advent candles, the side chapter index and the home highlights row were removed on request. The home intro is one left-aligned stack.
- Instagram is `https://www.instagram.com/bun.bun.bakes/?hl=en`.
- **Navigation is a floating glass pill at the bottom centre** (inspired by a minimal reference): mark, chapter links (highlighted for the chapter you are reading), the Cream/Green dots and "Order Now". On phones and tablets the links fold into a menu button that opens a panel above the pill. The landing buttons sit above it. A blurred giant chapter word behind headings was tried and reverted on request.
- **Seasonal chapter has a Christmas look** (class `xmas`): always evergreen with a soft glow, a slow sparse snowfall drawn on a canvas only while the chapter is on screen (off with reduced motion), and a hand-drawn holly sprig (SVG) at the top right. Label "Christmas 2026 · Advent collection".
- **Seasonal uses Christmas colours** on top of the brand: pine green background (`#1f3a2c`, soft glow), cranberry red (`#9e2b35`) for the 2-day notice and Order buttons, soft gold (`#d2b273`) for the italic heading, label, days count and chosen options, snow cream text; holly berries in cranberry.
- **Chapter order now:** Home, About, Seasonal (in season), Menu, Contact Us. The nav follows the page order automatically.
- **Landing:** the original logo entry exactly as agreed, plus one addition only: in season, a small line with a cranberry dot above the buttons, "Christmas plum cakes & hampers, now taking orders". The intro section follows below. Other landing ideas (stacked screen, arched photo split, glow and floating notes, wording moved up) were tried and rejected.
- **Seasonal (latest):** the same layout as before (heading, intro line, 2-day notice, plum cake and hamper cards) with touches from a calm reference: a soft blurred plum cake photo fading in behind the heading, and the days-to-Christmas count as a glass card with a gold arc that fills as Christmas nears. A full-screen scene with four floating cards was tried and reverted.
- **Spacing:** chapters are no longer forced to a full screen (that left empty bands); padding and heading sizes follow the screen height as well as the width, menu panels keep their own height, and there is no extra space after the Christmas cards.

## Brand direction from Allwyn, 26 Nov 2026
- Wants Bun Bun to feel like a premium, well-established dessert and bakery **brand with its own digital experience**, not a regular bakery menu or e-commerce site.
- **Landing buttons are now "Discover Our Creations" (to the menu) and, in season, "Explore Seasonal Editions"** (after the season: "Order on WhatsApp"). A **subtle WhatsApp icon sits in the floating pill** before Order Now (hidden below 360 px wide).
- Open: how far to take the wording and layout of the rest of the page toward this brand-led direction (see the questions put to the owner).
- **Brand-led wording and layout (26 Nov, "Wording and layout"):** nav labels are Home, About, **Seasonal Editions**, **Creations**, Contact Us; the pill button is **Enquire** (scrolls to Contact); all Order buttons became **Enquire** (WhatsApp messages still say "I would like to order" and carry the 2-day note). Chapter title "Our creations: Crafted fresh. Loved every bite." with a line under it. **Creations are photo-led feature cards** (one per category: big photo, number, name, a short line (`story` in `BUNBUN.menu`), tick your favourites as chips, one quiet Enquire that sends the ticked items). Cakes is a wide bespoke-cake card. Seasonal label is "Seasonal Editions · Christmas 2026". Contact WhatsApp button reads "Enquire on WhatsApp". The anchors (`#menu`, `#seasonal`, `#contact`) did not change.

## Bun Bun premium design review copy, 26 Nov 2026 (testing repo only)
- **Shareable review link (no `?preview` needed):** `https://roosewelt-nacth.github.io/AJ-groups/bunbun-premium/`. It is a copy of the current Bun Bun page (`bunbun-premium/index.html`, `site.css`, `site.js`) plus `premium.css` loaded after `site.css`; the live `/bunbun/` page is untouched. `noindex`, and `/bunbun-premium/` is disallowed in `robots.txt`. **Never copy this folder to the official repo.**
- **Premium layer (`premium.css`):** light heading weight, spaced small-caps labels, glass pill buttons, larger softer cards with a calm hover lift, and **chapters as soft sheets** (rounded top corners that rise over the previous chapter, footer too), plus a faint atmosphere on the landing. The landing logo entry is unchanged.
- **Dish photos are centred on the dish:** `assets/bunbun/menu-c/*.webp` (640 px squares) are re-cropped from `assets/bunbun/menu/` so each dish sits in the middle with even space around it (found by measuring the dish against its background; the area past the original edge is filled from the background). `bunbun-premium/site.js` points to `menu-c/`.
- To adopt it on the main page: copy `premium.css` to `bunbun/`, link it after `site.css`, and switch the photo paths to `menu-c/`.
- **Premium layer is now on the main Bun Bun page** (`bunbun/premium.css`, linked after `site.css`; photos from `menu-c/`) together with the brand wording and Creations feature cards. `/bunbun-premium/` stays as the shareable review copy and can be deleted later. Next step planned with the owner: a fresh redesign direction (see the plan put to the owner on 26 Nov).

## Bun Bun atmospheric redesign review copy, 26 Nov 2026 (testing repo only)
- `https://roosewelt-nacth.github.io/AJ-groups/bunbun-atmos/` : copy of the main Bun Bun page plus `atmos.css` (soft colour washes per chapter, airy alternating photo/text scenes with masked dish photos, glass pill notice, borderless plum cakes, glass contact panels). `noindex`, disallowed in `robots.txt`; never copy to the official repo. Main `/bunbun/` is unchanged.

## Ventures showcase review page, 26 Nov 2026 (testing repo only)
- `/ventures-showcase/` (`ventures-showcase/index.html`, standalone): the eight ventures as full-height panels (after a furniture-site reference video). Panels rise in, one opens full-bleed with a photo wipe, large name, line, status pill and a round thumbnail arrow; auto-plays every 5.2 s until the visitor hovers, taps or uses arrow keys. Phones stack the panels and open downwards. Wording and photos match the group page. `noindex`, disallowed in `robots.txt`; never copy to the official repo. Not wired into the main page yet.

## Bun Bun cream-only redesign, 26 Nov 2026 (testing repo first)
- **Cream is the only colour** on `/bunbun/`: `bunbun/cream.css` (loaded last) forces cream and brand-brown ink, chapters alternate two creams, the Cream/Green switch is gone, and Seasonal is cream with one small cranberry accent. The atmospheric layout (`atmos.css`, from the `/bunbun-atmos/` review copy) is now on the main page.
- **Enquiry basket:** ticking favourites in Creations shows a floating "N favourites chosen / Enquire on WhatsApp" pill that sends everything in one message (clear with the x).
- The ventures showcase page is kept on git branch `keep/ventures-showcase` (also in `ventures-showcase/`) for later use on the group page.

## Bun Bun new design from scratch, 27 Nov 2026 (testing repo only, `bunbun-new/`)
- A from-scratch "Warm from the oven" redesign, cream only, brand logo and assets kept. Open `/bunbun-new/?season=1` (no `?preview` needed). Files: `index.html`, `new.css`, `new.js` (business data in `BUNBUN` at its top), `vendor/` (GSAP + ScrollTrigger, Lenis, Matter.js, all pinned and self-hosted, see `THIRD-PARTY.md`). `noindex`, disallowed in `robots.txt`; never copy to the official repo until approved.
- Flow: oven-warming opening, hero with floating dishes and magnetic buttons, marquee, pinned "Our way" story (Mixed by hand, Baked to order, Boxed with care), Creations as a horizontal counter with a plain-WebGL chocolate ripple on photo hover, seasonal Christmas cream scene, About, Contact with draggable sprinkles (Matter.js) and the WhatsApp enquiry basket. Phones and reduced-motion get a plain stacked page, no pinning or physics.
- If approved: move it over `bunbun/` (keep the `noindex` and redirect until launch). Not yet checked on a real phone or other browsers.
- **Two colours only (27 Nov):** `bunbun-new/` uses only cream `#f8f2e4` and green `#4a442c` (plus transparency of those). Sections flip them (`.dark`: marquee, Creations, About). Sprinkles are green and cream with a green outline. Landing is an arch photo frame, a rotating "baked fresh" badge, two overlapping dishes and a details strip (Made by hand, Baked to order, Small batches).

## Bun Bun "Open your box" concept, 27 Nov 2026 (testing repo only, `bunbun-box/`)
- Experimental concept A, chosen by the owner: open `/bunbun-box/?season=1`. **No libraries** (plain CSS and JS, only transform and opacity move). Cream and green only. Files `index.html`, `box.css`, `box.js` (business data in `BUNBUN` at the top of `box.js`). `noindex`, disallowed in `robots.txt`; never copy to the official repo until approved.
- Flow: a cream lid with a green ribbon and a "seal" (tap, click or drag it, or press Enter); the two lid halves slide apart. Inside: "Your box is open." (green), then a **tray of compartments** (Brownies, Waffles, Desserts, Cakes, and Christmas in season). Tapping one opens a sheet (native `<dialog>`) where you tick favourites; a floating "N in your box" pill sends everything to WhatsApp in one message. **"Make my card"** draws a branded 1080x1350 share card on a canvas (logo, picks, dish photos, @bun.bun.bakes) and shares or saves it. **Mascot cursor** (the Bun Bun mark) on laptops, a small mark pop on taps on phones. About, Contact and a ribbon-tied footer follow.
- Not yet done: the Christmas lid variant, sound-free steam/crumb extras beyond the tick burst, real-phone and other-browser checks, and a decision on whether to replace `/bunbun/` with it.
- **Refinement pass, 27 Nov:** Lenis + GSAP + ScrollTrigger now drive the Bakery Box after the lid opens (copied into `bunbun-box/vendor/`, same pinned files as `bunbun-new/`): headline sinks and fades, treats drift up, tray heading drifts, each tile photo has parallax depth, the footer ribbon draws itself and the seal pops. Sheets pause Lenis and lock the page; the custom cursor hides inside sheets; crumbs now burst inside the sheet; the Cakes sheet uses a green panel with the cream mark; sheets close softly (Escape, click outside, ×) and give focus back. Lid: halves part with a slight tilt over a green interior, breathing ring on the seal, ring text fitted to the circle, Christmas wording in season. Share card redesigned (seal on a ribbon, picks as pills, overlapping dish photos). Reduced motion turns all of it off.
- **Stock photos, 27 Nov:** the Bakery Box now uses six free Unsplash photos in `assets/bunbun/stock/` (brownies, waffle, flan, mousse, fruit cake; `-sq` squares for treats and the share card). Credits and links are in `THIRD-PARTY.md`. They are not Bun Bun's own bakes: **replace them with real product photos before launch.** The main `/bunbun/` page still uses the older `menu-c/` photos.
- **All original content brought in (27 Nov):** the Bakery Box now carries everything from `/bunbun/`, restyled: landing lines, seasonal notice and buttons (Discover Our Creations / Explore Seasonal Editions, or Enquire on WhatsApp off season), the intro, a full **Seasonal Editions** chapter (countdown circle, both plum cakes with Half kg / 1 kg and alcohol notes, Christmas Hamper builder with size, contents and card message; each has "Add to box" and "Enquire"), Creations lead and 2-day notice, About with the full story, founder and philosophy, Contact with its lead, notice and buttons, nav labels (Home, Seasonal Editions, Creations, About, Contact Us) with the WhatsApp icon and Enquire, and the full footer (Explore, Order, FSSAI). The Christmas tray tile now jumps to Seasonal Editions. Page order: Home, Seasonal Editions, Creations, About, Contact Us.
- **One plum cake (27 Nov):** Seasonal Editions shows a single "Christmas Plum Cake" card. Visitors pick the type (Rum-soaked or Non-alcoholic) and the size (Half kg or 1 kg); the alcohol note, description, box entry and WhatsApp message follow the choice. Edit `plum` in `BUNBUN` (`bunbun-box/box.js`) to add, remove or rename a type.
- **Brand first (27 Nov, owner's choice):** the Bakery Box no longer opens behind a lid. The first screen is an editorial **brand stage** (cream): large BunBun wordmark, "Homemade taste. Baked to order. Made for every moment.", the categories line, the Christmas notice, Discover Our Creations / Explore Seasonal Editions (Enquire on WhatsApp off season), and the glossy brownie in an arch with a rotating seal. The box scroll scene that followed it was **reverted on request** (27 Nov); it was: a pinned ScrollTrigger scene on a green table: a cream box with a window, pressed wordmark, satin ribbon, bow and gift tag ("Baked fresh, just for you." / "Merry Christmas, from Bun Bun."). Scrolling unties the bow, lifts the lid in 3D, parts the tissue and ends on "Your box is open. Fill it with your favourites", then the intro follows. The old green "inside" hero and floating treats were removed.
- **Baker's counter landing (27 Nov, owner's choice after a reference trawl of Awwwards/Welling, Oatly and Tony's Chocolonely):** the brand stage was rebuilt to stop looking template-made. A **giant BunBun wordmark** bleeds off the edges, filled with a two-colour **halftone** brownie; a taped halftone **print** of a waffle; an inked, roughened **"Baked today" stamp**; a pinned **order slip** whose earliest pickup date is computed live (today plus `noticeDays`) with an "Order on WhatsApp" link that carries that date; a **bun mascot** whose eyes follow the pointer and blink; a masking-**tape marquee** of the categories; heavier Fraunces headings (weight to 900, WONK) and DM Mono for slips and labels. Halftone images are generated with PIL in two colours only (`assets/bunbun/stock/ht-print.webp`, `ht-word.webp`; script was kept outside the repo, regenerate from `waffle.webp` / `brownie-pour.webp`). Entrance uses CSS `rotate`/`translate`/`scale` properties so GSAP scroll effects (started 3.2 s after load) do not clash. The bun is an added character, not part of the brand kit: confirm with Allwyn.
- **Pre-push audit (27 Nov):** every button's text was measured against its box (page, sheets, seasonal, box pill, at 320 to 1280 wide, in and out of season). One real bug: season-only elements were reset to plain blocks, so "Explore Seasonal Editions" sat 11 px high; `.pb.only-season` and `.xpill.only-season` now keep `inline-flex`. After the fix no button was off by more than 1.5 px and no text overflowed. No dead links, broken images, duplicate ids or failed requests; no sideways scroll at any width tested. Known leftover: unused old-lid and "inside" rules remain in `box.css` (harmless, not yet pruned).
- **"Proof of Hand" landing upgrade (27 Nov), design only:** crop marks in the stage corners, a vertical running label, a live "Nº 001 · Fresh batch · <today>" line, faint paper grain, and two die-cut halftone stickers (`ht-st1.webp`, `ht-st2.webp`, thick cream border) on the print. **Removed on request the same day:** the click crumbs, the WebGL poke-able wordmark with its intro sweep, and the handwritten "poke the logo!" note (the owner wants design changes, not added animation). The older tick-burst inside the product sheets (`pop()` in `box.js`) was left in place; remove it too if wanted. Halftone images come from `waffle.webp`, `brownie-pour.webp`, `flan.webp`, `mousse-sq.webp`.
- **Landing rebuilt on the original logo entry (27 Nov, owner's direction: "use the previous version and do experimental design on top, get the working flow ready"):** base is the first agreed Bun Bun landing (the U n mark in its rotating text ring, ruled lines with diamonds, the wordmark, the two buttons). On top: an **annotated specimen plate**. The ring and mark are "Fig. 01", with four numbered callouts joined to the ring by thin leader lines (Homemade taste, Baked to order, Made for every moment, then Christmas editions in season or "Order ahead" otherwise). The leader lines are plain geometry drawn by `box.js` once and on resize (no animation); below 1100 px the callouts become a compact numbered list. The **flow** sits on the bottom rule: 01 Pick, 02 We bake (2-day rule), 03 Collect (live earliest pickup date, with an "Order on WhatsApp" link that carries it). Buttons: Discover Our Creations plus Explore Seasonal Editions (in season) or Enquire on WhatsApp. No new animations: only the existing fade-in and the ring turning. The counter version (halftone wordmark, print, stamp, slip, bun, stickers, crop marks, tape bar) was removed from the landing; its images remain in `assets/bunbun/stock/` unused. Audited: first screen fits 1280x800 exactly, no overlaps or clipping at 1280, 1024, 900, 860, 768, 375, 320, all button text centred, in and out of season.

## Baseline locked, 27 Nov 2026
- **Git tag `bunbun-box-landing-v1`** (commit `1767ca4`) marks the approved starting point for the next round: the Bakery Box with the annotated-specimen landing (original logo entry, four numbered callouts with leader lines, Pick / We bake / Collect flow, no new animation). To return to it: `git checkout bunbun-box-landing-v1 -- bunbun-box/` (or `git diff bunbun-box-landing-v1 -- bunbun-box/` to see what changed since).
- **Owner's next asks, built on top of that tag:** (1) bring back the **Cream / Green colour look switch** ("option 2" is the green look); (2) **alternating chapter colours** from the palette; (3) animate the landing "mind map" with a **DNA-like but not literal structure**, tied to the bakery theme; (4) **animate the Pick / We bake / Collect flow**. These ask for animation on purpose, which supersedes the earlier "no added animation" instruction for the landing only. Test repo first; never copy `bunbun-box/` to the official repo until approved.
- **Looks, alternating chapters, animated slogans and flow (27 Nov, on top of `bunbun-box-landing-v1`):** (1) **Cream / Green look switch** is back (two swatches in the nav pill; `html[data-look]`, saved as `bbboxlook`, flips `--c`/`--g`, updates `theme-color`, set before first paint). (2) **Alternating chapters:** `box.js` gives every second visible chapter (home+intro, Seasonal, Creations, About, Contact) the `.alt` class, which swaps the palette pair locally, so cream and green take turns down the page in either look (checked by computed colours). (3) **The slogans hold the animation (not the logo):** each side column has two twisting dough ropes with bead pearls on a canvas (`#braids`); every numbered dot rides one rope, the slogan text swings up to 15 px with the twist and comes slightly forward and back (`--z`), and the leader lines follow each dot to the ring; ropes grow in after load; the logo and ring are never touched; off below 1100 px and under reduced motion. (4) **Leader lines draw themselves** once, then their dots appear; callouts fade in one by one. (5) **The flow is animated:** 01, 02, 03 take turns (2.4 s each, then 1.6 s with all three complete, then restart): each top bar fills like piping, the number becomes a filled pill, inactive steps dim; pauses on hover; all steps shown complete under reduced motion. Verified: nav fits at 320 to 414 px in both looks, no button misalignment, no sideways scroll.
- **Owner asked next (27 Nov):** one connecting object like the helix, running the whole page top to bottom, in the bakery theme (options put to the owner: satin ribbon that ties the box, dough-braid spine with chapter pearls, piped-icing line, baker's twine).
- **(Superseded 28 Nov: the ribbon and the footer rebuild below were removed; see the 28 Nov section at the end.)** Ribbon, helix removed and new footer (27 Nov): the twisting dough ropes (helix) are gone; the landing is the previous annotated version, with thin lines from each numbered slogan to the ring. The satin ribbon now lives in `bunbun-box/ribbon.js` (no libraries): it hangs from the top and flows down the left margin of every chapter, reading each chapter's real margin so it never crowds content, and it is painted behind all content (canvas `z-index:1`, `.wrap/.th/.tray/.fw` at `z-index:2`). It takes each chapter's contrasting colour from its `--g`/`--c` variables, turns slowly like satin with a soft travelling sheen, ties small two-tone knots between chapters, draws itself as you scroll, then runs across the top of the footer and ties a bow. Laptops and tablets (700 px and up); phones get a plain band and seal. A tried version (collar round the ring with tails, wraps round tiles) was rejected as immature. **Footer rebuilt:** it takes the opposite colour pair of the chapter above (like the base of a gift box) centred under the bow (no hanging tag), with the line "Homemade taste. Baked to order. Made for every moment.", the 2-day notice, Enquire on WhatsApp and Instagram, three short columns (Explore / How it works / Good to know; FSSAI stays "to be added" until known), the big Bun Bun wordmark as the sign-off and a base line. A spiral and a left-right zigzag ribbon were tried on 27 Nov and rejected; the margin ribbon above is the one to keep.

## Bakery Box is now the main Bun Bun page, 28 Nov 2026 (testing repo)
- **`/bunbun/` now serves the Bakery Box** (`bunbun/index.html`, `box.css`, `box.js`, `vendor/`; a copy of `bunbun-box/`, which stays as the review copy: keep the two in sync, or point one at the other). It keeps the guard: without `?preview` visitors are sent to the home page, and it stays `noindex`. Review: `/bunbun/?preview&season=1`. The old one-page version is in git history (before this commit); the old redirect pages `menu/` and `custom-cakes/` now point to `#tray`. **Not pushed to the official repo.**
- **Removed:** the satin ribbon (`ribbon.js`) and the lines from the numbered slogans to the ring. **Landing words** are now quiet corner text (three small lines top-left, one bottom-right; one centred block under the wordmark below 1100 px).
- **Footer:** the original (brand line, Explore and Order columns, base line), with no painted band. **Colours were not changed** in this pass.
- **Spacing and alignment:** every chapter starts on the same left edge (container 1240 with the page padding inside, tray and footer included) and has an even, smaller gap above it.
- **Copy trimmed:** the 2-day notice only in the steps strip and the footer; shorter intro, seasonal and contact lines; About keeps story, founder and the philosophy (paragraph and five pills).
- **Photos:** Brownies, Waffles and Desserts use Bun Bun's own dish photos (`assets/bunbun/menu-c/`). Christmas still uses the stock fruit cake (its tile is a very wide strip). The stock photos in `assets/bunbun/stock/` are small and heavily compressed; Unsplash blocks automated downloads, so sharper originals must be downloaded by hand.
- **Menu sheet fix:** the sheet photo never zooms and overfills its panel by 1 px (the zoom was what showed a dark line at the edge at 125% display scaling); the sheet fades and rises without scaling, and the backdrop blur is off on phones. Tile photo zoom was cut (1.14 to 1.06; hover 1.06 to 1.03).

## Bun Bun page trims, 27 Nov 2026 (testing repo, not pushed)
- FSSAI licence number is `22426539000444` (`fssai` in `BUNBUN`, `bunbun/box.js`).
- Removed: the Christmas tile in Creations, the Pick / We bake / Collect strip, the "Freshly baked. Beautifully made." intro block, and the "Fig. 01 · Fresh batch · date" line (now "Freshly baked · Beautifully made"). The steps survive as one line in the Contact WhatsApp card.
- Cakes card spans the full row in the dark card style.
- About is three matched rows sized to their content: heading beside story, founder beside philosophy (under a rule), then the pills and licence line along the bottom. All older About overrides were deleted; the one block is at the end of `box.css`.
- Phones use native scrolling (no Lenis on touch) and the menu card title is a fixed 34 px.

## Bun Bun launch lock and Christmas experiment, 27 Nov 2026
- **Official repo now carries the Bakery Box `/bunbun/` page** (pushed 27 Nov from a commit on top of `official/main` with only site paths copied; no reels or review copies, and the official `robots.txt` was kept).
- **Launch lock:** `/bunbun/` opens by itself on **Sun 29 Nov 2026, 6:00 pm IST** (`Date.UTC(2026,10,29,12,30)` in the script at the top of `bunbun/index.html`): before then visitors without `?preview` go to the home page; after it the redirect and `noindex` lift. A matching script after the Bun Bun chapter in the home `index.html` swaps "Coming soon" for "Visit Bun Bun Cafe" and the card label to "Now open" at the same moment. `sitemap.xml` does not list `/bunbun/` yet.
- **Christmas experiment (testing review copy only):** `bunbun-box/xmas.css` and `xmas.js` restyle Seasonal Editions in pine `#1f3a2c`, cranberry `#9e2b35` and gold `#d2b273`: string of lights, holly, gold countdown seal, gift-tag plum cake, ribbon-wrapped hamper and light snow. Review at `/bunbun-box/?season=1`. Not on `/bunbun/` or the official repo.
- Pushing from this machine uses the GitHub CLI sign-in (`gh auth setup-git`).

## Bun Bun menu, photos and Ask Monisha chat, 29 Nov 2026 (both repos)
- Menu in `BUNBUN.cats` (`bunbun/box.js`): Brownies (8), Waffles, Pudding (Caramel), Cheesecakes (7), Cakes (16 flavours). Hamper list: Brownies, Cheesecake, Plum cake, Mousse, Chocolates, Cookies. WhatsApp is now Bun Bun's own number; the Location card was removed.
- Dish photos (AI-generated, supplied by the owner) are in `assets/bunbun/photo/`. Replace with real bakes when available.
- Menu sheets scroll with the mouse wheel (`data-lenis-prevent` on dialogs); the Enquire button is sticky.
- **Ask Monisha** (`bunbun/chat.js`, `chat.css`): the Bun Bun mark bottom right opens a tap-to-choose order chat (occasion, treats, flavours, size, date with 2-day notice, note) that ends in one WhatsApp message. No server. An illustrated avatar was rejected as childish; a real short video of Monisha or a line portrait were offered as later options (need her consent). `/bunbun-avatar/` is the testing-only review copy.
- Rebrand film (`reels/`, testing only): end card in brand fonts with "by AJ GROUPS", mockups re-shot from the current site, bottom text kept above the Instagram caption area. The version with the song is never committed.
- **29 Nov, later:** the menu (Creations) section on `/bunbun/` has the top-down dessert table as a softened, pinned background (`bunbun/table.css`, `table.js`, photo `assets/bunbun/photo/table.webp`); no colour patches behind text by the owner's request, readability comes from a light blur and an even cream wash over the whole photo. All Bun Bun review copies (`bunbun-box`, `-avatar`, `-table`, `-new`, `-premium`, `-atmos`) were deleted on request; `/bunbun/` is the one link. The 6 pm IST opening was tested with a faked clock (`reels/rec/timecheck.cjs`).

## Titles and venture credits, 1 Dec 2026 (live pages, both repos)
- **Owner's wording, used as given** (replaces the older "Founder and Certified Baker" and "Founder & Entrepreneur" wording above):
  - **Bun Bun:** Monisha Janet, **Co-Founder & Certified Baker**, "A venture by AJ Groups" (`bunbun/index.html` About row, "Meet our co-founder"; footer line "A venture by AJ Groups"; the style is `.who .venture` at the end of `bunbun/box.css`, now `?v=92`).
  - **Alven Studio:** Leena, **Co-Founder**, "A venture by AJ Groups" (new "Behind Alven" credit under the contact details in `alven/index.html`, style `.by`; footer line "A venture by AJ Groups").
  - **AJ GROUPS:** Allwyn Jerold, **Founder & Group Director** (home founder chapter, the side card, and the page's structured data `jobTitle`).
- Still says "founded and led by Allwyn Jerold" in `privacy/index.html`; that wording was left as it is. The old legacy `bunbun/site.js` footer string was updated too (that file is no longer loaded by the live page).
- **`/software/` (AJ Software Solutions first draft, 30 Nov):** exists on the test repo only (`noindex`, disallowed in `robots.txt`, returns 404 on the official site). Notes on it are not written up here yet.
- Pushing to the official repo means a commit on top of `official/main` with only the live site files (never reels, review pages or `/software/`).

## Alven Studio: new logo, selected work and launch film, 4 Dec 2026 (local, not pushed)
- **Logo kit** (from "Alven Studio final logo.zip", monochrome): mark (an A, a dot and a wave), spaced wordmark "ALVEN STUDIO", stacked lock-up. Web files in `assets/alven/`: `mark.svg` (vector traced from the PNG, IoU 0.996), `wordmark.png`, `logo-stacked-white|black.png`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`, `og-alven.jpg` (share image). The header logo is the mark plus the wordmark as CSS masks, so it follows the light and dark themes.
- **Home page:** a script after the Alven chapter turns "Coming soon" into "Visit Alven Studio" and the card label into "Now open" at **Sun 6 Dec 2026, 6:00 pm IST** (`Date.UTC(2026,11,6,12,30)`), same pattern as Bun Bun. The time was chosen to match Bun Bun; confirm with Allwyn.
- **Selected work replaces the dot-field "idea" section** (`#work`; nav, menu and dock say Work). Content and images from "ALVEN Studio — Portfolio Deck.pdf": Full House, Glavik Living, Bun Bun Bakes (the old identity), Lay's Five Elements (unofficial concept, the note stays), ALVEN Studio. Layout after a file-tab reference: a dark board with a vertical "Portfolio" spine, five paper folders with staggered numbered tabs, hairline rulers, crop marks and a "Folder 0N / 05" readout. Folders open on hover (first tap on phones, phones stack them), a click opens the project viewer (all images, deliverables, previous and next). Images: `assets/alven/work/*.webp` (25 files, about 0.9 MB, cut from the deck; the viewer loads them only when opened). Code: `alven/work.js` (data at the top), CSS in `alven/index.html` under "selected work"; `main.js` (now `?v=6`) lost the dot-field code. Services and process still use the old marketing wording, while the deck describes branding services; ask Allwyn which to show.
- **Logo launch film** (testing repo only, `reels/alven/`): `film.html` draws every frame from `render(t)` (vector mark, the site's colour-field shader, Inter and Instrument Serif, the glass orb); `rec.cjs sheet|video` records it (frames piped to ffmpeg); `score_alven.py` writes the original 120 bpm soundtrack. Output in `reels/alven/out/` (`Alven-Studio-Logo-Launch.mp4` with sound, `-silent.mp4`), 24 s, 1080x1920, 60 fps. Story: blueprint construction, orb drops into the dot, wordmark set in kerning boxes, tile, mosaic of brand cards, card to pill to circle, avatar variants, light profile page, rolling "Ideas that get ___" pills, the real site in a phone, zoom into the header mark, the mark becomes a window onto the colour field, fly through the dot, logo resolves. `CAPTIONS.md` has the caption pack. Placeholders to confirm: the handle `alven.studio`, the "LAUNCH 06.12.2026" line, and the stats "06 services / 05 steps / 01 studio".
