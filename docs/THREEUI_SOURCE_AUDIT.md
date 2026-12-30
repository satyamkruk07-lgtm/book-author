# ThreeUI Reference Source Code Audit — BOOK AUTHOR

> **Audit Scope:** Read-only forensic source code audit of [`docs/reference/Bestsellers Book Showcase.docx`](file:///c:/Users/satya/Projects/book-author/docs/reference/Bestsellers%20Book%20Showcase.docx).
> **Original DOCX modified?** No.
> **Packages installed / code modified / DB touched?** No.
> **Audit Date:** 2026-12-30

---

## 1. Executive Summary

The reference Word document is **666 pages** (`1,143,632` bytes compressed; `word/document.xml` `2,509,578` bytes; `5,140` extracted lines / `1,522,910` characters / `227,300` words). It contains **no embedded OOXML media parts, headers, footers, footnotes, comments, or hyperlinks** — all code and base64 assets live directly as plain text paragraphs inside `word/document.xml`.

All **five** requested components were read and inspected end-to-end (with all 24 inline base64 image payloads decoded programmatically for byte-size, MIME type, and pixel-dimension inspection).

### Key Findings at a Glance

| # | Component (DOCX Heading) | Source Status in DOCX | Renderer Architecture | Three.js Version | External Network Resources | Embedded Base64 Assets | Skill.md SHA-256 vs DOCX |
|---|---|---|---|---|---|---|---|
| 1 | **Bestsellers Book Showcase** | Complete HTML (`L3–L1873`, 1,871 lines, 55.1 KB) | **DOM + CSS 3D** (`perspective`, `preserve-3d`) + `<video>` | None | **6 Supabase Storage URLs** (3 JPG + 3 MP4) | None (1 inline SVG noise data URI) | DOCX `e0c9d72e5317` vs Skill `7c1ed1ca4a4c` (mismatch) |
| 2 | **Ashen Press** | Complete HTML (`L1974–L3668`, 1,695 lines, 1.15 MB) | **Three.js WebGL** (custom GLSL + `CanvasTexture` + 2-pass blur) + **Canvas 2D** wash overlay | **r181 (`0.181.0`)** via `unpkg` importmap | **unpkg CDN** (`three@0.181.0`) + **Google Fonts** (`Inter`, `EB Garamond`) | **20 WebP data URIs** (10 marks + 10 art plates, 789.1 KiB decoded) | DOCX `df24a3c1bbd3` vs Skill `5fe2554e578a` (mismatch) |
| 3 | **Bookshelf** | **INCOMPLETE** — React host TSX only (`L3765–L3879`, 115 lines, 3.6 KB); **missing `bookshelfRenderer.js`**, HTML, CSS, & atlases | **Three.js WebGL** (direct React canvas host; inferred from TSX + Skill.md) | **r165 (`0.165.0`)** (pinned per Skill.md; not imported in TSX) | None claimed (cannot verify without missing renderer) | **Missing** (2 atlases referenced in Skill.md) | DOCX `919856487ff3` vs Skill `6ef16625e670` (different format: git commit SHA) |
| 4 | **Gallery Heading** | Complete HTML (`L3979–L4499`, 521 lines, 19.3 KB) | **Canvas 2D** software 3D ring projection (no WebGL) | None | None | None | DOCX `8e42d2d5b497` == Skill `8e42d2d5b497` (**EXACT MATCH**) |
| 5 | **Character Filmstrip** (heading: `Character Carousel`) | Partial package — Light Filmstrip HTML only (`L4603–L5045`, 443 lines, 266.1 KB); **missing `character-wave.html`**, `CharacterCarousel.tsx`, & `styles.css` | **DOM + CSS 3D** (`perspective`, `preserve-3d`) | None | None | **4 JPEG data URIs** (512×512 portraits, 185.1 KiB decoded) | DOCX `49c64094a45c` vs Skill `4c98939e0e2b` (mismatch) |

### Critical Blockers Discovered

1. **Three.js is NOT shared across components — and 4 versions collide in this workspace:**
   - **Ashen Press (DOCX):** `three@0.181.0` via CDN importmap.
   - **Bookshelf (Skill.md):** `three@0.165.0` pinned (renderer missing from DOCX).
   - **Workspace `package.json`:** `three@^0.188.0` (and `@types/three@^0.188.0`).
   - **Installed `@designcodeio/threeui@1.2.0`:** bundles aliases `three128` (`npm:three@0.128.0`) and `three165` (`npm:three@0.165.0`), with `peerDependencies.three: ">=0.149 <1"`.
2. **Bookshelf is unusable from the DOCX alone** — `bookshelfRenderer.js`, `complete-shelf/index.html`, `styles.css`, the 7 book records, and both image atlases are completely absent from the document.
3. **Ashen Press is NOT present** in the currently installed `@designcodeio/threeui@1.2.0` package (checked `lib-dist/package-components/`), whereas the other 4 component families (`BestsellersBookShowcase`, `BookshelfScene`/`CompleteShelfLandingPage`, `CharacterCarousel`/`CharacterFilmstrip`/`CharacterWave`, `Gallery`/`GalleryHeading`) **are** present in `@designcodeio/threeui@1.2.0`.
4. **Major `Skill.md` vs actual source contradictions** were found in **Bestsellers Book Showcase**, **Ashen Press**, and **Gallery Heading** (documented per component below).
5. **No software license text exists anywhere inside the DOCX.** Only third-party product/studio/artwork names appear (FromSoftware, Higgsfield / GPT Image 2, Grainient.supply, Neuform, Codex, Claude Code, Cursor).
6. **Direct DOM/CSS injection is NOT safe** — 4 of the 5 components are standalone HTML documents with global `html`/`body`/`*` resets, duplicate DOM IDs (`#stage`, `#detail-title`, etc.), global `window` listeners, and **zero teardown logic** (`cancelAnimationFrame`, `removeEventListener`, `.dispose()`). They **must** be sandboxed in `<iframe>` boundaries (or fully refactored/rewritten during a later authorized implementation phase).

---

## 2. Reference Document Metadata & Extraction Verification

| Property | Value |
|---|---|
| File | `docs/reference/Bestsellers Book Showcase.docx` |
| Compressed size | `1,143,632` bytes (1.09 MiB) |
| ZIP entries | 11 XML files (`word/document.xml`, `styles.xml`, `settings.xml`, `webSettings.xml`, `fontTable.xml`, `theme/theme1.xml`, `docProps/core.xml`, `docProps/app.xml`, `[Content_Types].xml`, 2 `.rels`) |
| Embedded OOXML media (`word/media/*`) | **None (0)** |
| OOXML hyperlinks (`rels`) | **None (0)** |
| Word count / Pages (`docProps/app.xml`) | `227,300` words / `666` pages / `1,519,872` chars w/ spaces |
| Author / Last modified (`docProps/core.xml`) | `Satya Kumar` / created `2026-12-30T12:27:00Z`, modified `2026-12-30T12:38:00Z` |
| Extracted plain text (`document.txt`) | `5,140` lines, `1,522,910` chars (`1,524,746` UTF-8 bytes) |
| Total inline base64 images | **24** (20 WebP + 4 JPEG = `997,561` decoded bytes / `974.2 KiB`) |
| Extraction method | Full Python `zipfile` + `xml.etree.ElementTree` parse of `word/document.xml`, preserving tabs/breaks; every non-base64 line (`200,865` bytes) read in full. |

### Document Section Map

| Section | Extracted Line Range | Notes |
|---|---|---|
| `Bestsellers Book Showcase` → `Code` | `L1–L1873` | Heading `L1`, `Code` `L2`, HTML `L3–L1873` (`<!doctype html>`…`</html>`) |
| `Bestsellers Book Showcase` → `Skill.md` | `L1876–L1968` | Frontmatter + markdown instructions (92 lines) |
| `Ashen Press` → `Code` | `L1972–L3666` | Heading `L1972`, `Code` `L1973`, HTML `L1974–L3666` (ends at `</script>`; omits `</body>`/`</html>`) |
| `Ashen Press` → `Skill.md` | `L3670–L3761` | Frontmatter + markdown instructions (90 lines) |
| `Bookshelf` → `Code` | `L3763–L3878` | Heading `L3763`, `Code` `L3764`, TSX `L3765–L3878` (114 lines) |
| `Bookshelf` → `Skill .md` | `L3880–L3975` | Heading typo `Skill .md` (space before `.md`); 95 lines |
| `Gallery Heading` → `Code` | `L3977–L4498` | Heading `L3977`, `Code` `L3978`, HTML `L3979–L4498` (`<!DOCTYPE html>`…`</html>`) |
| `Gallery Heading` → `Skill .md` | `L4500–L4600` | Heading typo `Skill .md` (space before `.md`); 99 lines |
| `Character Carousel` → `Code` | `L4600–L5045` | Heading `L4600`, `Code` `L4601`, HTML `L4603–L5045` (`<!doctype html>`…`</html>`) |
| `Character Carousel` → `Skill.md` | `L5047–L5140` | Frontmatter + markdown instructions (92 lines) |

---

## 3. Existing Project Environment (Read-Only Context)

Inspected from [`package.json`](file:///c:/Users/satya/Projects/book-author/package.json) and `node_modules/` metadata (no files modified, nothing installed):

| Package | Version Installed | Relevance to Audit |
|---|---|---|
| `next` | `16.5.3` | App Router host; iframe sandboxing / client-only boundaries required for DOM/WebGL |
| `react` / `react-dom` | `19.3.1` | React 19 (note `@designcodeio/threeui` supports `>=18 <20`) |
| `three` / `@types/three` | `^0.188.0` | **Newer** than Ashen Press (`0.181.0`) and Bookshelf (`0.165.0`) |
| `@react-three/fiber` | `^9.8.2` | Not used by any of the 5 DOCX components (all are vanilla/imperative or DOM/Canvas2D) |
| `@react-three/drei` | `^10.7.9` | Not used by any of the 5 DOCX components |
| `@designcodeio/threeui` | `^1.2.0` | Contains `BestsellersBookShowcase`, `BookshelfScene`, `CompleteShelfLandingPage`, `CharacterCarousel`, `CharacterFilmstrip`, `CharacterWave`, `Gallery`, `GalleryHeading`. **Does NOT contain `AshenPress`.** Bundles `three128` (`0.128.0`) and `three165` (`0.165.0`). |
| `gsap` / `@gsap/react` / `lenis` | `^3.15.1` / `^2.1.2` / `^1.3.32` | Not used by any DOCX component (watch scroll/wheel event conflicts with `lenis`!) |
| `tailwindcss` | `4.3.3` | Global styles in Next.js must not bleed into components (and vice versa) |

---

## 4. Detailed Component-Wise Audit

### 4.1 Bestsellers Book Showcase

#### 1. Original Source Code Inventory
- **Location in DOCX:** `L3–L1873` (`1,871` lines, `55,106` chars, `55,129` UTF-8 bytes, SHA-256 prefix `e0c9d72e5317`).
- **Completeness:** **Complete standalone HTML5 document** (`<!doctype html>` through `</html>`), titled `"Field Manuals — Tools for Thought"`.
- **Internal Structure:**
  - `<head>` & `<style>` (`L3–L1354`): CSS custom properties (`--ink`, `--pink`, `--text`, `--paper`, `--serif`, `--ease`, `--mx`, `--my`), topbar, 3D book card layers (`.book-shadow`, `.book-back`, `.page-block`, `.page-fan` with 4 `<i>` leaves, `.front-cover`, `.cover-motion`, `.cover-copy`, `.open-badge`), `.detail-panel` + scrollable `.detail-scroll`, `.bottom-dock` + `.action-rail`, `.close-button`, `.blossom-field` (9 CSS 5-petal blossoms), `.menu-layer`, `.toast`, gallery/detail state rules (`[data-mode="detail"]`, `[data-menu="open"]`), and responsive/reduced-motion media queries.
  - `<body>` (`L1355–L1541`): 3 hardcoded books (`codex`, `claude`, `cursor`), detail panel, close button, blossom field, site menu, toast.
  - `<script>` (`L1542–L1871`): Self-executing IIFE containing `books` dictionary (steps, prompt, review, year `2026`), toast controller, `syncCoverMotion()`, `updateParallax()`, `selectBook()`, `closeDetail()`, `toggleMenu()`, and event listeners.
- **Minor source quirks observed (not modified):**
  - Duplicate `font-size: 14px;` immediately overridden by `font-size: 12px;` on `.ticket-button` (`L191–L192`).
  - `body` has `font-size` / `overflow: hidden` globally (`L46–L54`).
  - All detail panel action buttons except `#saveButton` are stubbed to `data-toast` messages (`"The collection is complete."`, `"Notes opened."`, `"Guide opened."`, `"Field edition · 2026"`).
  - `#saveButton` toggles `aria-pressed` in memory only (no persistence).

#### 2. Corresponding `Skill.md` Instructions (`L1876–L1968`)
- **Name:** `add-bestsellers-book-showcase`
- **Source revision cited:** `SHA-256 7c1ed1ca4a4c` (**does not match** DOCX text hash `e0c9d72e5317`).
- **Verified source files cited:**
  - `src/shaders/landing-pages/LandingPages.tsx`
  - `public/landing-pages/bestsellers-book-showcase.html`
- **Prescribed architecture:** Byte-exact HTML copied to `/landing-pages/bestsellers-book-showcase.html`, loaded in a full-size `<LandingPageFrame title="Bestsellers Book Showcase" sourceUrl="/landing-pages/bestsellers-book-showcase.html" />` iframe retaining forms, modals, downloads, popups, scripts, and same-origin resources.
- **Optional host props documented:** `headingFont`, `bodyFont`, `headingWeight`, `bodyWeight`, `primaryColor`, `typography`.
- **Contradictions with actual source code:**
  - Skill.md states *"All original media embedded in the authored HTML"* and *"All visual and video data remains embedded in the original HTML"*. **FALSE in DOCX source:** all 3 cover JPGs and 3 cover MP4 videos are **remote HTTPS URLs** hosted on Supabase Storage (see §4.1.4).
  - Skill.md claims no rebranding/rewriting should occur, yet the source contains hardcoded `"Field Manuals"` / `"Agents"` / `Codex` / `Claude Code` / `Cursor` content — replacing this for **BOOK AUTHOR** requires a conscious decision to fork/adapt (breaking byte-exact parity with Skill.md).

#### 3. Required Dependencies & Versions
- **JavaScript / npm dependencies:** **None** (zero imports, zero CDN scripts).
- **Web platform APIs required:** CSS 3D Transforms (`perspective`, `transform-style: preserve-3d`), CSS `clip-path`, `backdrop-filter`, `mask-image`, SVG `<feTurbulence>` filter, HTML5 `<video>`, `inert` attribute, `window.matchMedia`, `requestAnimationFrame`.
- **System font stack:** `"Iowan Old Style", "Palatino Linotype", Palatino, "Book Antiqua", Baskerville, Georgia, serif` (zero webfont requests).

#### 4. Assets & External Resources
- **Inline data URI (1):**
  - `L85`: Inline SVG fractalNoise grain overlay (`data:image/svg+xml,...`, `viewBox='0 0 180 180'`, `http://www.w3.org/2000/svg` namespace).
- **External Supabase Storage URLs (6 — NOT embedded!):**
  - `codex` cover JPG (`L1384`): `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/eafc13621b9605d30356b7d4396072b2593a46e0c47c96d17ba60ca03d98f925.jpg`
  - `codex` motion MP4 (`L1394`): `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/6b3318cc6a7da610e3a55369131b20a2419cda826d558da09da284f09582956d.mp4`
  - `claude` cover JPG (`L1415`): `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/99df6a45ad1f9dd7e47b65c064df0ae58c7c22069fadd9aa896754c3bad27123.jpg`
  - `claude` motion MP4 (`L1425`): `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/76a7b0b20e4992f91bb5febf2fa8edd2d33fd4b7bb0cda5f8ae0fffdff9d5a7e.mp4`
  - `cursor` cover JPG (`L1446`): `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/5f73c2c9094bbeef04fdc241909a4672235142882112ec15c6d130f89bf5fd16.jpg`
  - `cursor` motion MP4 (`L1456`): `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/aabcdc51e4d9f6c4cbf6656bbd3447d6b50814507395f9e5bd0efecd7c1b22b3.mp4`
- **Risk:** Depends on a third-party ThreeUI public Supabase bucket (`ublctyddhtbgaersvxxb.supabase.co`) remaining online, CORS/hotlink-accessible, and unchanged. **Not verified offline.**

#### 5. Renderer Architecture
- **Pure DOM + CSS 3D + HTML5 `<video>`.** No WebGL, no Canvas, no Three.js.
- Book geometry is constructed with layered DOM `<span>` elements positioned in 3D space via `perspective: 1400px` and `transform-style: preserve-3d` with CSS `repeating-linear-gradient` page edges and 4 fanned `<i>` page leaves.
- Cover motion uses 3 `<video autoplay muted loop playsinline preload="metadata">` layers faded in on `loadeddata`.
- Atmosphere uses a radial/linear gradient stage, SVG noise `mix-blend-mode: soft-light`, and 9 CSS-keyframed 5-petal `.blossom` elements shown only in detail mode.

#### 6. Animations & Interactions
- **Gallery mode:** Subtle viewport pointer parallax (`--mx`, `--my` on `:root`; `--local-x`, `--local-y` per card weighted `1.0` center / `0.58` sides) throttled by `requestAnimationFrame`.
- **Hover / Focus:** Card lifts `--hover-y: -28px`, `.book` scales `1.035` + `rotateX(-1.5deg)`, torn-edge `"Read"` badge pops in.
- **Select (`click`):** Transitions `body[data-mode="detail"]` — hero word blurs/fades out, unselected cards drop off bottom (`60vh`, `-200px`), selected card rotates open (`front-cover` `rotateY(-29deg)` with 4 fanned pages at `-4deg/-8deg/-12deg/-16deg`), detail panel & blossom field fade in.
- **Detail mode 3D orbit:** Pointer position relative to selected book center drives `--detail-yaw` (`±16deg`) and `--detail-pitch` (`∓10deg`).
- **Keyboard:** `Escape` closes menu first, then detail view; `inert` + `tabIndex` manage focus trapping; close button receives focus after transition (`700ms` or `0ms` reduced motion).
- **Menu:** Full-screen blurred `.menu-layer` toggled via `#menuButton`.
- **Save toggle & Toasts:** Ephemeral UI feedback (`1800ms` timeout).

#### 7. Responsive Behavior
- **Desktop (`> 900px`):** `body { overflow: hidden; }`; 3 overlapping angled cards centered; detail panel floats right (`width: min(47.5%, 650px)`).
- **Tablet (`<= 900px`):** `body { overflow: auto; }`; cards shift outward (`14%`, `50%`, `87%`); detail view expands stage height to `calc(100svh + 760px)` and stacks panel below the book (`top: calc(100svh + 48px)`).
- **Mobile (`<= 560px`):** Hides `.ticket-button` and `.year`; cards widen (`66vw`/`72vw`); action rail compacts (`font-size: 12px`, hides globe icon).
- **`prefers-reduced-motion: reduce`:** Hides `.cover-motion` videos (`display: none !important`), pauses video playback via JS `matchMedia` listener, collapses CSS animations/transitions to `0.001ms`, disables parallax updates.

#### 8. React Integration Requirements
- **Must run in an isolated `<iframe>`** (same-origin local HTML in `public/` or `srcDoc`) because it mutates `document.body.dataset.mode`, `document.body.dataset.menu`, `document.documentElement.style` (`--mx`, `--my`), and locks `body { overflow: hidden }`.
- Note: **CSP / Sandbox implication** — if using `sandbox`, it needs `allow-scripts` (and `allow-same-origin` only if serving from same-origin public URL or requiring storage/media policy). Must permit remote HTTPS `<video>` and `background-image` from `ublctyddhtbgaersvxxb.supabase.co` unless assets are mirrored locally.
- Parent container needs explicit height/width (e.g., `100svh` / `aspect-ratio`) and `overflow: hidden` (note mobile detail mode expects internal vertical scroll inside the iframe).

#### 9. Lifecycle & Cleanup Requirements
- Inside source HTML:
  - `requestAnimationFrame` calls: `2` | `cancelAnimationFrame`: **`0`** (one-shot throttled parallax, stops when idle)
  - `addEventListener` calls: `14` | `removeEventListener`: **`0`** (includes `document` `visibilitychange`/`click`/`keydown`, `window` `pointermove`/`pointerleave`, `reducedMotion` `change` with legacy `addListener` fallback)
  - `setTimeout` calls: `3` | `clearTimeout`: `1` (only `toastTimer`; the two `700ms` focus timers are not cleared)
  - Videos: Paused on `document.hidden` and `reducedMotion.matches` and non-selected books in detail mode.
- **Required host cleanup:** Unmounting the `<iframe>` is the only cleanup mechanism without rewriting the script.

---

### 4.2 Ashen Press

#### 1. Original Source Code Inventory
- **Location in DOCX:** `L1974–L3666` (`1,693` code lines, `1,154,242` chars, `1,156,001` UTF-8 bytes including base64 payloads; SHA-256 prefix `df24a3c1bbd3`).
- **Completeness:** **Complete functional HTML5 fragment/document** (uses HTML5 implicit `<html>`/`<head>`/`<body>` — omits closing `</body>` and `</html>`, ends at `</script>` on `L3666`). Titled `"Ashen Press — The Art Book Shelf"`.
- **Internal Structure:**
  - `<head>` links & `<style>` (`L1974–L2149`): Google Fonts (`Inter`, `EB Garamond`), warm kraft palette (`--bg: #c6ae8e`, `--ink: #241a12`), `canvas#gl`, fixed `header`, `.wash` torn-paper canvas, `.detail` panel, `.hint` floating pill, `footer` catalogue rail (`.tl`), `.mbar` mobile bar, `.menubtn`/`.menu` mobile drawer, `.loader` progress bar.
  - DOM markup (`L2151–L2172`): Canvas, header, wash canvas, detail panel, drag hint, footer, mobile bar/menu, loader.
  - Importmap (`L2174–L2176`): Maps `"three"` to `https://unpkg.com/three@0.181.0/build/three.module.js`.
  - `<script type="module">` (`L2178–L3666`):
    - **§1 Catalogue (`L2181–L2253`):** Constants `K`, `MOBILE_Q`, `REDUCED`, `STUDIO = 'FromSoftware'`, and 10 `BOOKS` entries (`nightreign`, `erdtree`, `ac6`, `elden-ring`, `sekiro`, `ds3`, `bloodborne`, `ds2`, `dark-souls`, `demons-souls`).
    - **§2 Canvas Helpers & Embedded Assets (`L2254–L2535`):** `PLATE_SRC` (10 WebP plates), `MARK_SRC` (10 WebP colophon stamps), `loadPlates()`, procedural `paintCover()`, `artBack()` (with 3 cropped plates, blurb, AP roundel, random barcode, hardcoded `£68.00`), `artSpine()`, `woodTexture()` (`1024×512` oak), `paperTexture()` (`512×512` tiling paper tooth), `wallTexture()` (`1024×1024` limewashed wall baked lighting/shadows).
    - **§4 Room & Shaders (`L2536–L3130`):** Note numbering skips `§3` in original comments! `WebGLRenderer`, 2-layer `Scene` (`LAY_BG = 0`, `LAY_FG = 1`), `wallMat` GLSL shader, `oakMaterial()` triplanar GLSL shader (shelves + uprights), shadow/contact/crease canvas sprite textures, `BOARD_FN` heightfield + `COVER_VS`/`COVER_FS` (bulge + chamfer + procedural linen tooth + satin specular), `SPINE_VS`/`SPINE_FS` (hollow back normal sweep + joint grooves), `pagesMaterial()` (`fwidth` anti-aliased page striations + tail shadow), custom `Tw` tween class & `Spring` physics class, `buildBook()`, shelf reflection shader `reflMat`.
    - **State machine (`L3131–L3203`):** `intro` → `inactive` ↔ `animatingForward` ↔ `active` ↔ `animatingBackward`, plus `flipActive()` / `lookInside()`.
    - **§5 Camera & Blur Composite (`L3204–L3306`):** Pointer-driven orbit camera, `WebGLRenderTarget` (`HalfFloatType`, `samples: 4` MSAA!), `256×256` noise `DataTexture`, `passMat` 32-tap **golden-angle spiral disk blur** fullscreen triangle pass.
    - **§6 UI & Torn Paper Wash (`L3307–L3498`):** Procedural fractal torn-edge paper sheet rendered onto `#wash` Canvas 2D with fiber grain & drop shadow, catalogue rail, mobile drawer/bar, `Raycaster` hover/drag/tap/flip.
    - **§7 Mode, Intro, Render Loop & Boot (`L3499–L3665`):** `applyMode()`, `MOBILE_Q` listener, `startIntro()`, `tick()` loop, async `boot()` awaiting `document.fonts.ready` (2.2s timeout) + `loadPlates()` + per-frame incremental `buildBook()`.
- **Minor source quirks observed (not modified):**
  - Duplicate CSS declaration `touch-action:none;user-select:none;-webkit-user-select:none;` (`L1996–L1997`).
  - `.mbar` `background:` declared at `L2093` (in `body.mobile .mbar`) and again at `L2118` and `L2124` (overriding color slightly `#cbb698` vs `#c6ae8e`).
  - Global debug hook exposed: `window.__COVERS = () => ({paint: paintCover, plates: PLATE})` (`L2387`).
  - Missing `</body>` and `</html>` closing tags (`L3666`).
  - `renderer` sets `antialias: false` on main canvas while using `samples: 4` MSAA on the `HalfFloatType` offscreen `WebGLRenderTarget` (WebGL 2 required for `samples > 0` and half-float color render targets!).
  - Inline `onclick="return false"` on header CTA `"Join the press"` (`L2158`).
  - Comment numbering jumps from `2 · CANVAS HELPERS` directly to `4 · THE ROOM`.
  - `artBack()` generates a different fake ISBN barcode on every call via seeded PRNG and hardcodes `£68.00` (`L2459`).

#### 2. Corresponding `Skill.md` Instructions (`L3670–L3761`)
- **Name:** `add-ashen-press`
- **Source revision cited:** `SHA-256 5fe2554e578a` (**does not match** DOCX hash `df24a3c1bbd3`).
- **Verified source files cited:**
  - `src/shaders/ashen-press/sources/ashen-press.html`
  - `src/shaders/ashen-press/AshenPress.tsx`
- **Prescribed architecture:** Byte-exact `ashen-press.html` mounted in an **opaque `allow-scripts`-only iframe sandbox**, unmounted whenever host or document is hidden.
- **Contradictions with actual source code:**
  - Skill.md states *"Asset handling: This effect has no required external assets."* — **self-contradictory** with its own Behavior Contract 15 lines later, which explicitly notes Three.js r181 and the two Google Fonts load from remote URLs.
  - Because `AshenPress` is **not** in `@designcodeio/threeui@1.2.0`, the DOCX is currently the **only** source for this component in the repository.

#### 3. Required Dependencies & Versions
- **Three.js:** **`0.181.0`** (`https://unpkg.com/three@0.181.0/build/three.module.js` via `<script type="importmap">`). **Note:** uses `#include <colorspace_fragment>` and `THREE.SRGBColorSpace` (modern Three.js r152+ APIs). Does **NOT** use any `three/addons` / `examples/jsm` modules!
- **Web Fonts:** Google Fonts CSS2 API — `Inter` (400, 500, 600) and `EB Garamond` (400, 500, 600, italic 400).
- **WebGL Capabilities:** Requires **WebGL 2** (because `new WebGLRenderTarget(..., { type: THREE.HalfFloatType, samples: 4 })` uses multisampled renderbuffers and half-float texture format; no WebGL1/software fallback implemented). Also uses `fwidth()` in `pagesMaterial` fragment shader (native in GLSL ES 3.00 / requires `OES_standard_derivatives` in GLSL ES 1.00 — Three.js r181 uses WebGL 2 by default).
- **Note on `three@0.188.0` compatibility:** Because Ashen Press imports only core `three` (no addons, no postprocessing classes, no deprecated `outputEncoding`), it is a strong candidate to test against local `three@0.188.0` if self-hosted later — **but untested and not guaranteed** (always verify `#include <colorspace_fragment>`, `ShaderMaterial` behavior, and `HalfFloatType` RT).

#### 4. Assets & External Resources
- **External URLs (3):**
  - `L1978`: `https://fonts.googleapis.com` (preconnect)
  - `L1979`: `https://fonts.gstatic.com` (preconnect, `crossorigin`)
  - `L1980`: `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&display=swap`
  - `L2175`: `https://unpkg.com/three@0.181.0/build/three.module.js`
- **Embedded base64 WebP images (20 total = `808,062` decoded bytes / `789.1 KiB`):**
  - **`MARK_SRC` — 10 colophon stamps (`L2303–L2312`, all `160×160` lossless WebP `VP8L`, `64,070` bytes decoded):**
    - `nightreign` (5,716 B), `erdtree` (11,870 B), `ac6` (6,982 B), `elden-ring` (8,448 B), `sekiro` (5,860 B), `ds3` (4,902 B), `bloodborne` (5,232 B), `ds2` (5,028 B), `dark-souls` (5,084 B), `demons-souls` (4,948 B).
  - **`PLATE_SRC` — 10 cover art plates (`L2316–L2325`, all `768×1152` lossy WebP `VP8`, `743,992` bytes decoded):**
    - `nightreign` (54,330 B), `erdtree` (110,140 B), `ac6` (66,806 B), `elden-ring` (74,528 B), `sekiro` (72,740 B), `ds3` (67,162 B), `bloodborne` (91,572 B), `ds2` (75,334 B), `dark-souls` (79,930 B), `demons-souls` (51,450 B).
- **Procedural textures (generated at boot / lazily on demand):**
  - `1024×1024` wall bake + `512×512` paper tooth + `1024×512` oak wood + `256×256` shadow + `256×96` contact + `256×64` crease + `256×256` blur noise + 10× `768×1152` front covers + 10× `142×1152` spines + lazy 10× `768×1152` back covers (created on first hover/flip!).
  - **Estimated GPU VRAM footprint:** ~**80–130 MB** uncompressed textures when all back covers are loaded (10 front + 10 back `768×1152×4` RGBA ≈ 68 MB + mipmaps ≈ 90 MB + wall/wood/paper/RT MSAA buffers).

#### 5. Renderer Architecture
- **Hybrid Three.js r181 WebGL + Canvas 2D overlay:**
  - **Pass 1 (Background Scene, `LAY_BG`):** Renders wall, oak shelves/uprights, shadows, reflections, and all resting books into `rt` (`HalfFloatType`, `samples: 4` MSAA).
  - **Pass 2 (Fullscreen Composite):** Renders `quadScene` with `passMat` — straight copy when idle, **32-tap golden-angle spiral disk blur** (jittered by `noiseTex`) when a book is active/animating.
  - **Pass 3 (Foreground Pass, `LAY_FG`):** `renderer.clearDepth()` then renders the active lifted book crisply over the blurred shelf.
  - **Overlay Canvas 2D (`#wash`):** Pre-baked procedural torn-edge kraft paper sheet composited on the left behind the `.detail` panel during reading mode.
- **No OrbitControls or lighting objects** — all shading is hand-written analytical key/fill lighting inside custom GLSL `ShaderMaterial`s.

#### 6. Animations & Interactions
- **Boot & Intro:** Progress bar animates across font load → plate decode → 10 book builds (1 frame yield each); wall & oak fade in (`1000ms`), books stagger fade in (`78ms` step, `460ms` fade). Chrome elements rise with `data-d` delays.
- **Ambient:** Pointer orbits camera subtly (`orbitAz: 0.085 rad`, `orbitEl: 0.052 rad`; damped to `0.42×` when reading).
- **Hover (desktop):** Raycast against invisible `hit` planes or hover footer catalogue button → book lifts (`+0.085 Y`, `+0.075 Z`), un-leans to `[0,0,0]`, micro-tilt spring (`sWob`, `k=80, c=6`) follows UV, lazily generates back cover texture.
- **Select / Read (`click`):** Book flies to right foreground (`activeX: 0.72`, `activeZ()` fills 60% desktop / 86% mobile), background blurs (`intensity: 0 → 16`), torn-paper `.wash` + `.detail` slide in from left.
- **Drag & Flip:** Pointer drag rotates active book via `sWob` spring (`rx` clamped `±0.62`, free `ry`); short tap (`moved < 10px`), `"Look inside"`, or `Space` flips book `180°` to reveal back cover. Floating `"Drag to turn"` pill tracks pointer.
- **Reset:** Click outside book, `"Close"` button, or `Escape`.
- **Mobile (`<= 767px`):** Stacked deck (`mTilt`, `mStepZ`, `mStepY`) scrolled via `wheel` or vertical `touchstart`/`touchmove` with snap timers (`170ms` / `60ms`) and hamburger catalogue drawer.

#### 7. Responsive Behavior
- **Breakpoint:** `window.matchMedia('(max-width: 767px)')` switches `MOBILE` live via `change` event (`applyMode()`), hiding shelves/wall shadows/reflections/footer and showing `.mbar` + `.menubtn`.
- **Camera framing:** Dynamically fits `boxX: 5.86 × boxY: 3.36` with `maxWidthPx: 1550` clamp on desktop, or `mFill: 0.62` width fit on mobile.
- **`devicePixelRatio`:** Capped at `Math.min(devicePixelRatio, 2)`.
- **`prefers-reduced-motion: reduce`:** Checked **once** at load (no live `change` listener); disables camera orbit & UV parallax and shortens intro/hover/active durations.

#### 8. React Integration Requirements
- **Strict sandbox isolation required** (`<iframe sandbox="allow-scripts" srcDoc={...} />` per Skill.md, or local HTML in `public/`). Note: with `sandbox="allow-scripts"` alone (opaque origin), verify CDN `importmap` (`unpkg.com`) and Google Fonts still load cleanly in target browsers without CORS failures, and confirm no CSP blocks `data:` images or `https://unpkg.com`.
- **CRITICAL:** Unmount iframe (or pause/destroy) when scrolled off-screen or route changes — WebGL context + MSAA `HalfFloatType` render target consumes significant GPU VRAM and can exhaust browser WebGL context limits (~8–16 active contexts).
- **Content adaptation blocker:** Books, studio name (`FromSoftware`), `"ASHEN PRESS"` imprint, `£68.00` price, and all 20 embedded art plates/marks are hardcoded.

#### 9. Lifecycle & Cleanup Requirements
- Inside source HTML:
  - `requestAnimationFrame` calls: `3` (`tick` infinite loop + `frame()` helper) | `cancelAnimationFrame`: **`0`**
  - `addEventListener` calls: `22` | `removeEventListener`: **`0`**
  - `setTimeout` calls: `8` | `clearTimeout`: `1` (`snapTimer` only)
  - `.dispose()` calls: **`0`** (geometries, `CanvasTexture`s, `DataTexture`, `ShaderMaterial`s, `WebGLRenderTarget`, `WebGLRenderer` are never disposed).
  - **`webglcontextlost` / `webglcontextrestored`:** **Not handled.**
  - **`visibilitychange`:** Used only once during `boot()` (`if (!document.hidden) await frame()`), **NOT** used to pause `tick()`! So `requestAnimationFrame` runs continuously in background tabs unless the iframe is unmounted!
  - **Required host cleanup:** Unmount iframe on route exit / visibility loss (`IntersectionObserver` + `document.visibilitychange`).

---

### 4.3 Bookshelf

#### 1. Original Source Code Inventory
- **Location in DOCX:** `L3765–L3878` (`114` lines, `3,645` chars/bytes, SHA-256 prefix `919856487ff3`).
- **Completeness:** **SEVERELY INCOMPLETE.** Only the thin React wrapper `BookshelfScene.tsx` is included in the DOCX.
- **What IS present:**
  - `BookshelfScene({ className = "" }: BookshelfSceneProps)` component managing `hostRef`, `canvasRef`, `state` (`"loading" | "ready" | "unavailable"`), `errorMessage`.
  - Instantiates `createBookshelfRenderer(host, canvas, { onReady, onError })`.
  - Sets up `ResizeObserver` on `host` calling `renderer.resize()`.
  - Renders 30 hidden DOM hook elements (`.bookshelf__source-controls`, `aria-hidden="true"`) expected to be mutated imperatively by the missing renderer (`#loading`, `#fallback-status`, `#browse-ui`, `#detail-panel`, `#selection-title`, `#selection-note`, `#counter`, `#palette-label`, `#markers`, `#previous`, `#next`, `#inspect`, `#close-detail`, `#reset-view`, `#toggle-book`, `#previous-page`, `#next-page`, `#page-label`, `#page-counter`, `#detail-eyebrow`, `#detail-title`, `#detail-deck`, `#detail-binding`, `#detail-format`, `#detail-theme`, `#detail-motif`, `#live-region`, `#pointer-label`, `#pointer-label-index`, `#pointer-label-title`).
  - Fallback UI paragraph `.bookshelf__unavailable` when `state === "unavailable"`.
- **What is MISSING from the DOCX:**
  1. **`./bookshelfRenderer.js`** (hard import on `L3766` — component will not compile without it).
  2. **`complete-shelf/index.html`** (cited in Skill.md as canonical source).
  3. **`styles.css`** (`.bookshelf`, `.bookshelf__canvas`, `.is-ready`, `.bookshelf__source-controls`, `.bookshelf__unavailable`, detail controls layout).
  4. **7 exact book records & cover-atlas crops.**
  5. **2 embedded owned atlases** (cover artwork atlas + walnut texture atlas).
  6. **Note:** `BookshelfScene.tsx` in the DOCX only passes `{ onReady, onError }` — it does **NOT** wire `onSelectionChange` or `onModeChange` shown in Skill.md's snippet.

#### 2. Corresponding `Skill.md` Instructions (`L3880–L3975`)
- **Heading typo in DOCX:** `Skill .md` (space before `.md`).
- **Name:** `add-bookshelf`
- **Source revision cited:** `6ef16625e670b0285bb689bdebffc1d728c6deb1` (git commit SHA, not comparable to TSX snippet hash).
- **Verified source files cited:**
  - `complete-shelf/index.html`
  - `src/shaders/bookshelf/bookshelfRenderer.js`
  - `src/shaders/bookshelf/BookshelfScene.tsx`
- **Prescribed architecture:** Direct React + TypeScript host (`BookshelfScene.tsx`), **NOT** an iframe! Uses Three.js `r165` (`OrbitControls`, `RoomEnvironment`, `RoundedBoxGeometry`, `RectAreaLightUniformsLib`).
- **Note:** `@designcodeio/threeui@1.2.0` (already installed in `node_modules`) contains `BookshelfScene` and `CompleteShelfLandingPage` plus `three165` (`npm:three@0.165.0`). Whether those match the exact DOCX revision should be checked during implementation planning (not copied/modified during this audit).

#### 3. Required Dependencies & Versions
- **Three.js:** **Pinned `r165` (`0.165.0`)** per Skill.md (NOT present in the DOCX TSX snippet itself).
- **Three.js addons required (per Skill.md):**
  - `OrbitControls`
  - `RoomEnvironment`
  - `RoundedBoxGeometry`
  - `RectAreaLightUniformsLib`
- **React:** `useEffect`, `useRef`, `useState` (React 18/19 compatible).
- **Browser APIs:** `ResizeObserver`, WebGL.

#### 4. Assets & External Resources
- **Per Skill.md:** 2 exact embedded owned atlases — **cover artwork atlas** and **walnut texture atlas**; no network asset lookup required.
- **In DOCX:** **0 assets present** (missing).

#### 5. Renderer Architecture
- **Three.js r165 WebGL** mounted directly onto a React-managed `<canvas>` (no iframe boundary!).
- **Passes (per Skill.md):** 1 live scene render + PMREM environment bake (`RoomEnvironment`).
- **Materials/geometry (per Skill.md):** Procedural cloth, foil, page stacks, flexible page geometry, `RoundedBoxGeometry`, `RectAreaLightUniformsLib`.
- **Internal implementation details:** **Unverifiable** from DOCX because `bookshelfRenderer.js` is absent.

#### 6. Animations & Interactions (Per Skill.md Only — Unverifiable in Code)
- Shelf carousel motion & volume selection (`#previous`, `#next`, `#markers`).
- Click-to-inspect (`#inspect`, `#close-detail`).
- Cover drag (`#toggle-book`) and paginated leaf drag (`#previous-page`, `#next-page`).
- `OrbitControls` orbit, pan, and `#reset-view`.
- Keyboard focus (`tabIndex={0}` on host `<div>`) and reduced motion.

#### 7. Responsive Behavior
- Driven by `ResizeObserver` on `hostRef` calling `renderer.resize()`.
- Exact breakpoints / camera target math / pixelRatio clamping (`≤ 2` per Skill.md): **Unverifiable** without `bookshelfRenderer.js` and `styles.css`.

#### 8. React Integration Requirements
- **Direct React client component (`"use client"` required in Next.js 16 App Router)** — uses hooks, `ResizeObserver`, and WebGL `<canvas>`.
- **DOM ID collision hazard:** Renders **30 hardcoded global `id="..."` attributes** (`#loading`, `#detail-title`, `#detail-panel`, `#previous`, `#next`, etc.) — **cannot mount two `BookshelfScene` instances on the same page** unless the renderer uses `host.querySelector(...)` instead of `document.getElementById(...)`! (Cannot verify without `bookshelfRenderer.js`.)
- **TypeScript note:** Imports `./bookshelfRenderer.js` and casts `as CodexRenderer` — requires either a `.d.ts` declaration, `allowJs`, or TS conversion.
- Notice `BookshelfScene` expects `state === "ready"` to add `.is-ready` class, and sets `data-state="loading|ready|unavailable"`.

#### 9. Lifecycle & Cleanup Requirements
- In `BookshelfScene.tsx` (`L3785–L3817`):
  - Cleanly sets `disposed = true` before calling `resizeObserver.disconnect()` and `renderer.dispose()`.
  - Catches synchronous throws AND rejected `renderer.ready` promises.
  - **Missing verification:** Internal cleanup inside `bookshelfRenderer.js` (rAF cancellation, listeners, WebGL context loss, geometry/texture/PMREM disposal) **cannot be audited** until the missing file is supplied.
  - **React StrictMode warning:** In dev mode, React 19 StrictMode double-invokes `useEffect` (mount → dispose → mount); `createBookshelfRenderer` must be strictly idempotent and fully release the first WebGL context on `dispose()`.

---

### 4.4 Gallery Heading

#### 1. Original Source Code Inventory
- **Location in DOCX:** `L3979–L4498` (`520` lines; `L3979–L4499` incl. trailing blank = `19,305` chars, `19,335` UTF-8 bytes, SHA-256 prefix **`8e42d2d5b497` — EXACT match to Skill.md**).
- **Completeness:** **Complete standalone HTML5 document**, titled `"New Grainient Collection Added — motion"`.
- **Internal Structure:**
  - `<style>` (`L3985–L3989`): Fullscreen black `#000`, `overflow: hidden`, `canvas { width: 100vw; height: 100vh }`.
  - `<canvas id="stage">` (`L3992`).
  - `<script>` (`L3993–L4496`): Strict-mode IIFE with:
    - Fixed design coordinate space `2962 × 2160` (`DASP = DW / DH`).
    - `RING`: 12 tiles, radius `a: 712`, `ratio: 0.492` (~60.5° plane tilt), `axis: 25.5°`, `tile: 346`, `radius: 0.22`, `dist: 13`, `phase: 93°`.
    - `DUR = 15.015` seconds per full revolution.
    - `HEAD`: `['NEW GRAINIENT', 'COLLECTION ADDED']` (`CAP = 142`, bold sans).
    - Deterministic xorshift PRNG (`rng`) + `160×160` `grainTile`.
    - 12 procedural `512×512` `ART` tile painters (gradients, wavy silk bands, liquid-chrome folds, grain overlay) + darker desaturated reverse-side textures (`TEX.front` / `TEX.back`).
    - Pre-rendered offscreen `headLayer` and `labelLayer` (rebuilt on `resize`).
    - Painter's-algorithm depth sort (`z = c*U[2] + s*V[2]`) drawing back tiles → `headLayer` → front tiles → `labelLayer`, using affine `ctx.setTransform(...)` approximations of perspective-projected tiles.
    - Public control globals: `window.__DUR`, `window.__seek(t)`, `window.__play()`, `window.__pause()`, `window.__time()`.
- **Minor source quirks observed (not modified):**
  - Comment at `L4043` says *"eleven grainy gradient 'wallpapers'"*, but `ART` actually contains **12** generators (`0..11`).
  - Hardcoded third-party branding/copy: `"NEW GRAINIENT"`, `"COLLECTION ADDED"`, `"VOID BLUE / GRADIENT STRIPS / RED AURA"`, `"2026"`, `"GRAINIENT.SUPPLY"`, `"(50+) Gradients Backgrounds Added,"`, `"Gradients & AI-Generated Backgrounds"`.
  - **No `prefers-reduced-motion` support.**
  - Uses `if (x.letterSpacing !== undefined)` feature check (supported in Chromium/Firefox; safe fallback in Safari).

#### 2. Corresponding `Skill.md` Instructions (`L4500–L4600`)
- **Heading typo in DOCX:** `Skill .md` (space before `.md`).
- **Name:** `add-gallery-heading`
- **Source revision cited:** `SHA-256 8e42d2d5b497` (**EXACT MATCH** to `L3979–L4499`).
- **Verified source files cited:**
  - `src/shaders/neuform-isolated/sources/gallery-heading.html`
  - `src/shaders/neuform-isolated/NeuformIsolatedEffects.tsx`
- **Prescribed architecture:** Byte-exact HTML in `<iframe srcDoc={focusedSource} sandbox="allow-scripts" />` with post-load focus adapter & optional outer-frame CSS filter grading.
- **MAJOR Contradictions between `Skill.md` and actual HTML source:**

| Property | Skill.md Claim | Actual DOCX HTML Source (`8e42d2d5b497`) |
|---|---|---|
| Motion trigger | *"hold still until the pointer arrives, then orbit"* / *"settles back to a stop on leave"* | **Auto-plays continuously** (`playing = true`, `15.015s/rev`). **Zero pointer/hover listeners exist.** |
| Variants / Fields | 4 galleries (`matte \| glitch \| riso \| halftone`) | **Single gallery only** (grainy gradients + liquid chrome). |
| Tile aspect ratio | *"twelve **4:3** plates — one flat colour each, shaded by a procedural noise field"* | **12 square (`512×512`, 1:1)** multi-color gradient/silk/chrome paintings. |
| Headline font | *"hover-driven **serif** headline"* (`serif \| didone \| oldstyle \| sans`) | **Sans-serif only** (`"Helvetica Neue", Helvetica, "Inter", Arial, system-ui, sans-serif`, weight `700`). |
| Customization props | `mode`, `palette`, `font`, `weight`, `headlineSize`, `field` | None implemented in HTML (hardcoded `#000`, `#d0d0d0`, `#fff`, `#b0b0b0`). |

> **Audit Note:** The exact SHA-256 match proves the HTML was not corrupted in the DOCX — rather, `Skill.md` describes the broader **ThreeUI React wrapper / multi-variant catalog entry**, not the single standalone Neuform/Grainient HTML export.

#### 3. Required Dependencies & Versions
- **JavaScript / npm dependencies:** **None** (pure ES5-style vanilla JS).
- **Three.js:** **None.**
- **Web platform APIs:** HTML5 Canvas 2D (`createLinearGradient`, `createRadialGradient`, `shadowBlur`, `globalCompositeOperation: 'lighter' | 'overlay' | 'saturation' | 'multiply'`, `setTransform`, `measureText().actualBoundingBox*`, `imageSmoothingQuality: 'high'`).

#### 4. Assets & External Resources
- **External URLs:** **None (0).**
- **Embedded binary/base64 assets:** **None (0).**
- **100% procedural Canvas 2D textures** (`12` front + `12` back at `512×512`, ~24 MB uncompressed backing memory + `160×160` grain tile + viewport-sized `headLayer` & `labelLayer`).

#### 5. Renderer Architecture
- **Pure Canvas 2D software renderer** (no WebGL, no Three.js, no CSS 3D).
- **Zero WebGL context consumption** — very lightweight to coexist alongside WebGL scenes!
- **Performance note:** `buildTextures()` runs synchronously on startup using multiple heavy Canvas 2D `shadowBlur` passes across 12 `512×512` canvases — can cause a brief main-thread startup hitch (~50–250ms depending on device/GPU acceleration of 2D canvas).

#### 6. Animations & Interactions
- **Continuous seamless loop:** `DUR = 15.015s`, `spin = (t / DUR) * 2π`, running inside `requestAnimationFrame(frame)`.
- **User interactions in source:** **None.** No click, hover, pointer, wheel, touch, or keyboard handlers.
- **Programmatic hooks on `window`:** `__DUR`, `__seek(t)`, `__play()`, `__pause()`, `__time()` (suitable for recording/frame-capture or external wrapper control).

#### 7. Responsive Behavior
- Computes `S = Math.min(W, H * DASP)` (`DASP = 2962 / 2160 ≈ 1.371`), letterboxing/fitting the design frame inside any aspect ratio centered on `#000`.
- Corner labels (`pad = 88 * K`) hug viewport edges; headline + flanking notes scale with `K`.
- `devicePixelRatio` capped at `Math.min(window.devicePixelRatio || 1, 2)`.
- Rebuilds `headLayer` and `labelLayer` on every `resize` event (un-debounced).
- **`prefers-reduced-motion`:** **Not implemented.**

#### 8. React Integration Requirements
- Sandbox via `<iframe sandbox="allow-scripts" srcDoc={...} />` (no network permissions required!).
- If mounted directly without iframe, it would leak `window.__DUR`/`__seek`/`__play`/`__pause`/`__time`, claim `#stage` (collides with Bestsellers `.stage` / Character Filmstrip `#stage`!), and lock `html, body { overflow: hidden; background: #000 }`.
- **Content adaptation blocker:** Hardcoded `"NEW GRAINIENT COLLECTION ADDED"` / `"GRAINIENT.SUPPLY"` branding must be replaced for **BOOK AUTHOR** if used (will break Skill.md SHA-256 parity).

#### 9. Lifecycle & Cleanup Requirements
- Inside source HTML:
  - `requestAnimationFrame` calls: `2` | `cancelAnimationFrame`: **`0`**
  - `addEventListener` calls: `1` (`window.resize`) | `removeEventListener`: **`0`**
  - `visibilitychange`: **None** — runs continuously even when hidden or scrolled off-screen.
  - `window.__pause()` exists as a hook if host communicates via `postMessage` or same-origin ref.
- **Required host cleanup:** Unmount iframe when off-screen/unmounted.

---

### 4.5 Character Filmstrip (DOCX Heading: `Character Carousel`)

#### 1. Original Source Code Inventory
- **Location in DOCX:** `L4603–L5045` (`443` lines, `266,062` chars/bytes, SHA-256 prefix `49c64094a45c`).
- **Completeness:** **Complete standalone HTML5 document** for the **light `filmstrip` variant only** (`character-filmstrip.html`, `<title>Character Filmstrip</title>`).
- **What is MISSING vs `Skill.md`:**
  - `character-wave.html` (the dark responsive wave variant).
  - `CharacterCarousel.tsx` (the React host + `postMessage` speed/scale adapter).
  - `styles.css`.
- **Internal Structure:**
  - `<style>` (`L4609–L4849`): Warm parchment palette (`#d8c9ad` stage, `#e7d9bd` card stock, `#171612` dark card footer, `#ce5d20`/`#d86724` terracotta accents), architectural grid + radial spotlight (`--pointer-x`), subtle multiply grain (`::before`), edge vignette (`::after`), `perspective: 1450px`, 3D `.card` styling driven by `--focus` CSS var (`sepia`, `saturate`, `box-shadow`), `.sr-only` accessibility text.
  - Markup (`L4850–L4858`): `<main class="stage" id="stage">` + `<div class="deck" id="deck" data-testid="filmstrip">`.
  - `<script>` (`L4859–L5043`):
    - `portraits`: 4 inline base64 JPEGs (`sophie`, `marcus`, `julian`, `elena`).
    - `profiles`: **9 cards** cycling the 4 portraits (`Sophie Lee` ×2, `Marcus Thorne` ×3, `Julian Hong` ×2, `Elena Rossi` ×2).
    - Circular phase math (`wrappedDelta`, `nearestIndex`, `moveTo`), pointer/wheel/keyboard listeners, and continuous `requestAnimationFrame(render)` loop computing 3D transforms, blur, opacity, z-index, and `aria-current`.
- **Minor source quirks observed (not modified):**
  - Placeholder agency/team bios (`"Experience Designer"`, `"CGI Artist"`, `"Lead Web Engineer"`, `"Brand Strategist"`) repeated across 9 slots — **not** unique authors.
  - Uses `innerHTML` with static template strings (safe as-is, must escape if wired to DB author records later!).
  - `role` font size drops to `clamp(5px, 0.48vw, 7px)` — **very small / below typical legibility & accessibility thresholds** on both desktop and mobile!
  - `card` uses `data-testid="filmstrip"` on deck.
  - `prefers-reduced-motion` sets `ease = 1` (instant snap, still runs `requestAnimationFrame` continuously and still runs idle drift sine wave after 3.6s!).

#### 2. Corresponding `Skill.md` Instructions (`L5047–L5140`)
- **Name:** `add-character-carousel`
- **Source revision cited:** `SHA-256 4c98939e0e2b` (**does not match** DOCX HTML hash `49c64094a45c`).
- **Verified source files cited:**
  - `character-filmstrip.html` (present in DOCX)
  - `character-wave.html` (**missing** from DOCX)
  - `src/shaders/character-carousel/sources/character-filmstrip.html`
  - `src/shaders/character-carousel/sources/character-wave.html`
  - `src/shaders/character-carousel/CharacterCarousel.tsx` (**missing** from DOCX)
- **Prescribed architecture:** React variant host selecting `"filmstrip" | "wave"`, sandboxed `allow-scripts`-only iframe, `postMessage` adapter for `speed` and `scale`, outer-iframe CSS filter grading for `opacity` and `palette`, pause when host/document hidden.
- **Note:** `@designcodeio/threeui@1.2.0` (already installed) includes `CharacterCarousel`, `CharacterFilmstrip`, and `CharacterWave`.

#### 3. Required Dependencies & Versions
- **JavaScript / npm dependencies:** **None.**
- **Three.js:** **None.**
- **Web platform APIs:** CSS 3D Transforms (`perspective`, `preserve-3d`, `translate3d`, `rotateX/Y/Z`), CSS `filter` (`sepia`, `saturate`, `contrast`, `blur`), CSS `clamp()`, `mix-blend-mode: multiply`, `matchMedia`, `requestAnimationFrame`.
- **System font stack:** `"Arial Narrow", "Helvetica Neue", Arial, sans-serif` and `ui-monospace, "SFMono-Regular", monospace`.

#### 4. Assets & External Resources
- **External URLs:** **None (0).**
- **Embedded base64 JPEG portraits (4 total = `189,499` decoded bytes / `185.1 KiB`, `252,668` base64 chars):**
  - `sophie` (`L4864`): `image/jpeg`, `512×512` (`SOF0`), `48,056` bytes.
  - `marcus` (`L4865`): `image/jpeg`, `512×512` (`SOF0`), `44,976` bytes.
  - `julian` (`L4866`): `image/jpeg`, `512×512` (`SOF0`), `49,410` bytes.
  - `elena` (`L4867`): `image/jpeg`, `512×512` (`SOF0`), `47,057` bytes.
- **Note:** Same 4 images are rendered 9 times via `data:` URIs duplicated in `img.src` (fine for data URIs, ~185 KB HTML overhead).

#### 5. Renderer Architecture
- **Pure DOM + CSS 3D (`transform-style: preserve-3d`).** Zero WebGL, zero Canvas, zero Three.js.
- All 9 cards stay mounted and receive inline `style.transform`, `opacity`, `filter: blur(...)`, `zIndex`, `--focus`, and `aria-current` updates every animation frame.
- Exponential focus curve `focus = exp(-distance² * 1.28)` drives depth (`z`), scale, grayscale/sepia falloff, shadow depth, and blur.

#### 6. Animations & Interactions
- **Pointer hover (`pointermove`):** Smoothly scrubs carousel phase (`nx * 3.1` desktop, `ny * 2.2` mobile), shifts radial spotlight (`--pointer-x`), and tilts focused card (`rotateX`, `rotateY`).
- **Pointer leave:** Resets spotlight and returns target to `state.base`.
- **Wheel:** `preventDefault()` (`{ passive: false }`), steps `state.base` ±1 by dominant axis (`deltaY` or `deltaX`).
- **Click / Focus:** `moveTo(index)` takes shortest circular path to clicked/focused card.
- **Keyboard:** Global `keydown` listener (`ArrowRight`/`ArrowDown` = +1, `ArrowLeft`/`ArrowUp` = -1) with `preventDefault()`.
- **Idle drift:** After `3600ms` of no input while pointer inactive, gently oscillates `±2.45` cards via `Math.sin(idle * 0.00042)`.

#### 7. Responsive Behavior
- **Breakpoint:** `< 650px` (JS `innerWidth < 650` AND CSS `@media (max-width: 650px)`).
- **Desktop (`>= 650px`):** Horizontal fanned arc (`horizontalSpacing: clamp(112, 11.6vw, 168)`), `cursor: ew-resize`.
- **Mobile (`< 650px`):** Vertical serpentine stack (`verticalSpacing: clamp(88, 11.2vh, 122)`, horizontal sine wave `25px`), `cursor: ns-resize`, `min-height: 560px`, wider card `clamp(142px, 47vw, 180px)`.
- **`prefers-reduced-motion: reduce`:** Removes `will-change: auto` and forces `ease = 1`, **but does NOT stop the rAF loop or idle sine-wave drift**!

#### 8. React Integration Requirements
- Sandbox in `<iframe sandbox="allow-scripts" srcDoc={...} />` (no network access needed!).
- **Wheel & scroll-jacking hazard:** `stage.addEventListener("wheel", ..., { passive: false })` calls `event.preventDefault()` unconditionally! On a full multi-section website (especially alongside **`lenis`**, which is installed in `package.json`), hovering over this iframe will trap vertical page scrolling!
- **Global arrow-key hazard:** When iframe has focus, arrow keys call `preventDefault()` and stop page scrolling.
- Needs explicit container height (`min-height: 440px` desktop, `560px` mobile).

#### 9. Lifecycle & Cleanup Requirements
- Inside source HTML:
  - `requestAnimationFrame` calls: `2` | `cancelAnimationFrame`: **`0`**
  - `addEventListener` calls: `6` (`card click`/`focus`, `stage pointermove`/`pointerleave`/`wheel`, `window keydown`) | `removeEventListener`: **`0`**
  - **`visibilitychange`:** **None** — runs `requestAnimationFrame` and updates inline CSS filters/transforms continuously even in hidden tabs.
- **Required host cleanup:** Unmount iframe when off-screen/unmounted.

---

## 5. Renderer & Three.js Version Conflict Matrix

> **Do NOT assume these components share a renderer.** Four distinct rendering technologies are mixed across the five components:

| Component | Rendering Engine | Uses Three.js? | Three.js Version | Uses WebGL Context? |
|---|---|---|---|---|
| Bestsellers Book Showcase | DOM + CSS 3D + `<video>` | No | — | No (uses 3 hardware video decoders) |
| Ashen Press | Three.js WebGL + custom GLSL + Canvas 2D | **Yes** | **`0.181.0`** (CDN) | **Yes (WebGL 2)** + `HalfFloatType` MSAA RT |
| Bookshelf *(missing renderer)* | Three.js WebGL (React host) | **Yes** | **`0.165.0`** (pinned) | **Yes (WebGL)** + PMREM bake |
| Gallery Heading | Canvas 2D software projection | No | — | No |
| Character Filmstrip | DOM + CSS 3D | No | — | No |

### Four-Way Three.js Version Matrix in This Repo

| Source | Three.js Version | Notable Breaking Changes / Differences |
|---|---|---|
| `@designcodeio/threeui` bundled alias `three128` | `0.128.0` | Legacy `outputEncoding`, `sRGBEncoding`, pre-`ColorManagement`, old addons path |
| `@designcodeio/threeui` bundled alias `three165` *(matches Bookshelf)* | `0.165.0` | Modern `outputColorSpace`, `SRGBColorSpace`, WebGL2 default |
| Ashen Press DOCX importmap | `0.181.0` | Newer shader chunks / renderer internals; imports core `'three'` only (no addons) |
| Root `package.json` `three` & `@types/three` | `0.188.0` | Newest in repo; matches React 19 / R3F 9 / Drei 10 stack |

**Why single-version forcing is risky:**
- **Bookshelf (`r165`)** depends on `OrbitControls`, `RoomEnvironment`, `RoundedBoxGeometry`, and `RectAreaLightUniformsLib` — upgrading directly to `0.188.0` risks subtle lighting, shadow, tone-mapping, shader-chunk, or addon API drift. Keeping `r165` isolated (or using `@designcodeio/threeui`'s isolated `three165` alias) protects visual fidelity.
- **Ashen Press (`r181`)** uses custom GLSL shaders with `#include <colorspace_fragment>` and `HalfFloatType` MSAA `WebGLRenderTarget` and imports **only** core `'three'`. It **must NOT** load `three@0.181.0` from `unpkg` alongside another runtime unless sandboxed in an iframe — **inside an iframe**, it gets its own isolated ES module graph and global `THREE` instance with **zero conflict** with `three@0.188.0` or `three@0.165.0`. (For production reliability & offline builds, bundling/self-hosting `0.181.0` locally is preferable to `unpkg.com`.)

---

## 6. Coexistence & Isolation Analysis

### Can All 5 Components Safely Coexist on the Same Page?

- **Directly in the same DOM / React tree:** **NO.** Guaranteed breakage.
- **Isolated inside sandboxed iframes (with Bookshelf as its own scoped host or iframe) + lazy mounting:** **YES — with strict performance & UX guardrails.**

### Specific Collision Hazards (If NOT Isolated)

| Hazard | Affected Components | Details |
|---|---|---|
| **Duplicate DOM IDs** | Bestsellers, Ashen Press, Bookshelf, Gallery Heading, Character Filmstrip | `#stage` (Gallery Heading + Character Filmstrip), `#detail-title` (Ashen Press + Bookshelf), `#detail` vs `#detail-panel`, `#loading` vs `#loader`, `#menu` |
| **Global CSS resets & body locks** | All 4 HTML docs | `html, body { overflow: hidden; height: 100%; background: ... }`, `* { box-sizing: border-box }`, bare element selectors (`header`, `footer`, `button`, `a`, `canvas`) |
| **CSS class collisions** | Bestsellers, Ashen Press, Character Filmstrip | `.stage`, `.footer`, `.meta`, `.pill`, `.detail`, `.menu`, `.book` |
| **Global `window` properties** | Ashen Press, Gallery Heading | `window.__COVERS`, `window.__DUR`, `window.__seek`, `window.__play`, `window.__pause`, `window.__time` |
| **Global keyboard/pointer listeners** | Bestsellers, Ashen Press, Character Filmstrip | `Escape` (Bestsellers + Ashen Press), `Space` (Ashen Press), `Arrow*` (Character Filmstrip with `preventDefault()`), `pointermove` (Bestsellers + Ashen Press) |
| **Scroll / wheel hijacking** | Ashen Press (mobile), Character Filmstrip, Lenis (in `package.json`) | Character Filmstrip calls `wheel` `preventDefault()` unconditionally, blocking page scroll when hovered |
| **WebGL context exhaustion & GPU memory** | Ashen Press + Bookshelf | Only 2 WebGL contexts among the 5 (well under browser ~8–16 limit), **but** both allocate heavy VRAM (Ashen Press MSAA half-float RT + ~90 MB cover textures; Bookshelf PMREM + atlases). Mount **only when near/in viewport** and unmount when scrolled away! |
| **Continuous rAF CPU/GPU drain** | Ashen Press, Gallery Heading, Character Filmstrip | None pause on `document.hidden`; all 3 spin `requestAnimationFrame` continuously (plus Bestsellers plays 3 looping `<video>`s concurrently). |

### Coexistence Matrix

| Component | Safe With Others in Iframe? | WebGL Contexts | Always-On rAF? | Traps Page Wheel/Keys? |
|---|---|---|---|---|
| Bestsellers Book Showcase | Yes (needs Supabase media or local copy) | 0 | No (idle parallax only; 3 videos play) | Only `Escape` when focused |
| Ashen Press | Yes (lazy-mount strongly recommended) | **1 (WebGL 2)** | **Yes** | Mobile `wheel` listener; `Space`/`Escape` when focused |
| Bookshelf *(needs missing files)* | **Verify** — direct DOM host uses 30 global IDs! | **1 (WebGL)** | Unknown | Likely (`OrbitControls` zoom/drag!) |
| Gallery Heading | Yes | 0 | **Yes** | No |
| Character Filmstrip | Yes (mitigate wheel trap!) | 0 | **Yes** | **Yes** (`wheel` `preventDefault()` + arrow keys) |

---

## 7. Complete Missing Assets & Incomplete Items Checklist

| Component | Missing / External Item | Impact |
|---|---|---|
| **Bestsellers Book Showcase** | 3 remote JPG covers + 3 remote MP4 videos on `ublctyddhtbgaersvxxb.supabase.co` | Hard external dependency; breaks offline or if bucket changes; contradicts Skill.md "embedded" claim |
| **Bestsellers Book Showcase** | Original `LandingPages.tsx` wrapper referenced in Skill.md | Minor (easy to host via iframe) |
| **Ashen Press** | Remote `three@0.181.0` from `unpkg.com` | Breaks offline / CSP-strict environments / CDN outages |
| **Ashen Press** | Remote Google Fonts (`Inter`, `EB Garamond`) | Fallback to system fonts if offline/blocked (note Next.js has `next/font/google`) |
| **Ashen Press** | Closing `</body>` and `</html>` tags | Implicit in HTML5 parsers; harmless in browsers, note if using strict XML/HTML tooling |
| **Ashen Press** | Absent from installed `@designcodeio/threeui@1.2.0` | DOCX is currently the sole source |
| **Bookshelf** | **`bookshelfRenderer.js`** | **BLOCKER** — TSX will not compile or run |
| **Bookshelf** | **`complete-shelf/index.html`** | **BLOCKER** — canonical reference missing |
| **Bookshelf** | **`styles.css`** | **BLOCKER** — layout/canvas sizing/fallback styles missing |
| **Bookshelf** | **7 book records + cover artwork atlas + walnut texture atlas** | **BLOCKER** — no visual assets present |
| **Gallery Heading** | 3 other variants (`matte`, `glitch`, `riso`, `halftone`), serif/font options, hover-orbit wrapper (`NeuformIsolatedEffects.tsx`) | Skill.md describes features not present in DOCX HTML |
| **Character Filmstrip** | `character-wave.html` (dark wave variant) | Missing if dual-variant carousel is desired |
| **Character Filmstrip** | `CharacterCarousel.tsx` (`postMessage` speed/scale adapter) + `styles.css` | Missing host wrapper |

---

## 8. Licensing, Attribution & Third-Party IP Audit

### 8.1 Licensing Information Inside the DOCX

**There is NO license text, SPDX identifier, copyright header, or redistribution notice anywhere inside `docs/reference/Bestsellers Book Showcase.docx`.**

The only attribution/third-party IP references found inside the DOCX text are:

| Line(s) | Component | Notice / Reference Found | Concern Level |
|---|---|---|---|
| `L11`, `L1380–L1630` | Bestsellers Book Showcase | Product names & descriptions for **`Codex`**, **`Claude Code`**, **`Cursor`** | **Medium** — placeholder third-party trademarks/content; replace with BOOK AUTHOR titles/copy |
| `L1384–L1456` | Bestsellers Book Showcase | Supabase URLs under `threeui-media/scene-images/embedded/*` | **Medium** — confirm rights to redistribute/self-host ThreeUI preview media |
| `L2209–L2251` | Ashen Press | **`STUDIO = 'FromSoftware'`** + **10 copyrighted game titles** (`Elden Ring`, `Nightreign`, `Shadow of the Erdtree`, `Armored Core VI`, `Sekiro`, `Dark Souls I/II/III`, `Bloodborne`, `Demon's Souls`) | **HIGH** — third-party game IP/trademarks; **MUST replace** with academic publishing volumes before public release |
| `L2298` | Ashen Press | Comment: *"The plates are generated artwork (**Higgsfield · GPT Image 2**), inlined as data URIs"* | **HIGH** — AI-generated artwork inspired by copyrighted franchises; verify commercial terms & replace with original BOOK AUTHOR covers |
| `L2175` | Ashen Press | `https://unpkg.com/three@0.181.0/build/three.module.js` | Low — Three.js is MIT (retain license header if self-hosted) |
| `L1980` | Ashen Press | Google Fonts: `Inter`, `EB Garamond` | Low — SIL Open Font License 1.1 |
| `L3984`, `L4017`, `L4388`, `L4518` | Gallery Heading | **`GRAINIENT.SUPPLY`** branding & `"New Grainient Collection Added"` + Skill.md note *"Neuform export"* | **HIGH** — third-party site/brand identity; **MUST replace** text/copy for BOOK AUTHOR |
| `L4863–L4879` | Character Filmstrip | 4 AI/generated portraits (`"Generated portrait of ..."`) + placeholder names (`Sophie Lee`, `Marcus Thorne`, `Julian Hong`, `Elena Rossi`) | **Medium** — replace with real/licensed BOOK AUTHOR authors & verify portrait rights |

### 8.2 Separate Package License Context (Outside DOCX — Read-Only Check)

From the already-installed [`node_modules/@designcodeio/threeui/LICENSE`](file:///c:/Users/satya/Projects/book-author/node_modules/@designcodeio/threeui/LICENSE) and [`ASSET-LICENSES.md`](file:///c:/Users/satya/Projects/book-author/node_modules/@designcodeio/threeui/ASSET-LICENSES.md):
- **`@designcodeio/threeui@1.2.0` (Community package):** **MIT License** (`Copyright (c) 2026 Meng To`).
- **Fonts bundled in package** (`Fragment Mono`, `Instrument Serif`, `Newsreader`, `Lexend`, `Onest`): SIL OFL 1.1.
- **External catalog media** (`threeui.com` / public media endpoints): Explicitly **NOT** covered by the MIT license in `ASSET-LICENSES.md`.
- **Important distinction:** `ASSET-LICENSES.md` states *"No Pro or Beta component source or component-specific asset is included."* Since **Ashen Press** is absent from the Community package, **verify your license/entitlement to use Ashen Press's code and embedded art plates** before shipping in production!

---

## 9. Recommended Integration Strategy (Architecture Plan Only — Do Not Implement Yet)

Target stack: **Next.js 16.5.3 + React 19.3.1 + Tailwind 4.3.3 + TypeScript 5** (already in `package.json`).

### Recommended Containment Model

1. **Preserve strict isolation via `<iframe>` + lazy mounting (`IntersectionObserver`)** for the 4 standalone HTML components:
   - Serve canonical or adapted HTML files from `public/threeui/...` (or `srcDoc` for zero-asset scenes), so CSS resets, DOM IDs, global listeners, `window.__*` hooks, and Three.js versions **never leak** into Next.js or each other.
   - Mount each iframe **only while near/in viewport** (with rootMargin buffer, e.g., `200px`), and **unmount** on route change or far scroll-out so WebGL contexts, `HalfFloatType` MSAA render targets, `<video>` decoders, and continuous `requestAnimationFrame` loops are cleanly released.
   - Add an explicit `visibilitychange` wrapper in the React host to unmount/pause heavy scenes when the tab is hidden.
2. **Bookshelf:** Decide source-of-truth first!
   - Since the DOCX is missing `bookshelfRenderer.js`, `styles.css`, and both atlases, either **(a)** recover the missing files from your reference source or **(b)** import the already-installed `@designcodeio/threeui` `BookshelfScene` / `CompleteShelfLandingPage` (with its isolated `three165` runtime), verifying strict single-instance mounting & `dispose()` behavior under React 19 StrictMode.
3. **Resolving Three.js Version Conflicts:**
   - Do **NOT** upgrade Bookshelf (`r165`) to `0.188.0` blindly, and do **NOT** force Ashen Press (`r181`) to share `window.THREE` with Bookshelf.
   - Inside an iframe, Ashen Press runs its own isolated ES module graph — recommend **self-hosting `three@0.181.0` locally** (under `public/vendor/three-0.181.0/`) instead of `unpkg.com` to guarantee offline stability, CSP safety, and version pinning. (Alternatively, verify whether Ashen Press renders identically against `three@0.188.0` before deciding to drop the extra copy.)
4. **Asset Localization & Content Replacement:**
   - Mirror/replace Bestsellers Book Showcase's 6 Supabase media files with BOOK AUTHOR's own academic book covers/videos in `public/` or your own Supabase bucket (do not hotlink `ublctyddhtbgaersvxxb.supabase.co` in production).
   - Replace Ashen Press's 10 FromSoftware titles/plates/colophons, Gallery Heading's `GRAINIENT.SUPPLY` branding, Bestsellers' `Codex`/`Claude Code`/`Cursor` copy, and Character Filmstrip's 4 placeholder portraits with BOOK AUTHOR academic publishing content (and escape any dynamic DB strings rather than using `innerHTML`).
5. **UX / Accessibility / Lenis Coordination:**
   - Address Character Filmstrip's unconditional `wheel` `preventDefault()` so page scrolling isn't trapped when hovering the carousel (e.g., require drag/click/horizontal wheel or add explicit prev/next buttons + pause control).
   - Fix `prefers-reduced-motion` gaps in **Gallery Heading** (no support) and **Character Filmstrip** (still drifts/loops).
   - Raise Character Filmstrip `.role` minimum font size above `5–7px` for legibility.
   - Ensure every iframe has a meaningful `title` attribute and fallback image/poster while WebGL loads or if WebGL2 fails (`webglcontextlost`).
6. **Suggested Page-Role Mapping for BOOK AUTHOR (Conceptual Only):**
   - **Hero / Featured Releases:** `Bestsellers Book Showcase` (3 flagship academic monographs with interactive open-cover detail panel).
   - **Interactive Catalogue Wall:** `Ashen Press` (10-volume tactile clothbound shelf — heaviest WebGL scene, place on dedicated showcase route or lazy-mounted band).
   - **Reading Room / Inspection Shelf:** `Bookshelf` (7-volume rotatable shelf with page-turning inspection — requires missing renderer recovery or package import).
   - **Editorial Collection Divider:** `Gallery Heading` (lightweight Canvas 2D rotating ring headline — zero WebGL cost!).
   - **Authors / Editorial Board Strip:** `Character Filmstrip` (reusable card carousel — adapt copy, font sizes, and wheel behavior).

---

## 10. Pre-Implementation Decisions Required Before Coding

Before starting website development, confirm:

1. **Bookshelf source of truth:** Supply the missing `bookshelfRenderer.js` + `styles.css` + atlases, **or** authorize using `@designcodeio/threeui@1.2.0`'s `BookshelfScene` / `CompleteShelfLandingPage`?
2. **Ashen Press license & IP replacement:** Confirm license entitlement for Ashen Press (absent from Community MIT package) and confirm all 10 FromSoftware volumes/plates will be replaced with BOOK AUTHOR titles/artwork.
3. **Byte-exact preservation vs adaptation:** Since all 4 standalone HTML files contain third-party placeholder branding (`Field Manuals/Codex/Claude/Cursor`, `Ashen Press/FromSoftware`, `GRAINIENT.SUPPLY`, `Sophie/Marcus/Julian/Elena`), confirm whether to fork them into clean BOOK AUTHOR components/templates (breaking Skill.md SHA-256 parity intentionally).
4. **Remote dependencies policy:** Mirror `three@0.181.0`, Google Fonts (via `next/font` or local files), and Bestsellers cover media locally (recommended) vs keep external CDNs?
5. **Gallery Heading mismatch:** Do you want the **DOCX Canvas 2D auto-rotating gradient/chrome ring** (`8e42d2d5b497`), or the **pointer-hover 4-variant serif gallery** described in its `Skill.md`?
6. **Character Carousel variant:** Is the **light Filmstrip** (`character-filmstrip.html` in DOCX) sufficient, or do you also want the **dark Wave** variant (`character-wave.html`, present in `@designcodeio/threeui@1.2.0` but missing from DOCX)?
