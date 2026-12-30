# ThreeUI Integration Plan — BOOK AUTHOR

> **Project:** BOOK AUTHOR — Cinematic 3D Academic Publishing Website
> **Inputs Reviewed:**
> 1. [`docs/THREEUI_SOURCE_AUDIT.md`](file:///c:/Users/satya/Projects/book-author/docs/THREEUI_SOURCE_AUDIT.md)
> 2. [`docs/reference/Bestsellers Book Showcase.docx`](file:///c:/Users/satya/Projects/book-author/docs/reference/Bestsellers%20Book%20Showcase.docx) *(preserved untouched)*
> 3. Installed package `@designcodeio/threeui@1.2.0` (read-only inspection of `package.json`, `lib-dist/`, `LICENSE`, `ASSET-LICENSES.md`, `FONT-LICENSES.md`, `THIRD_PARTY_NOTICES.md`)
> 4. Workspace config: [`package.json`](file:///c:/Users/satya/Projects/book-author/package.json), [`next.config.ts`](file:///c:/Users/satya/Projects/book-author/next.config.ts), [`app/layout.tsx`](file:///c:/Users/satya/Projects/book-author/app/layout.tsx), [`app/globals.css`](file:///c:/Users/satya/Projects/book-author/app/globals.css)
>
> **Status:** Planning only — no components implemented, no packages installed, no database tables created, no Supabase changes made.
> **Date:** 2026-12-30

---

## 1. Confirmed Scope & Decisions Summary

| # | Component | Status | Source Strategy | Isolation Boundary |
|---|---|---|---|---|
| 1 | **Bestsellers Book Showcase** | **INTEGRATE (Adapted)** | Separately adapted **BOOK AUTHOR** version forked conceptually from DOCX reference (`L3–L1873`); original DOCX preserved untouched | Sandboxed `<iframe>` *or* scoped React CSS-3D component (recommended: **adapted React + CSS-3D module** with zero external hotlinks — see §5.1) |
| 2 | **Ashen Press** | **EXCLUDED** | Do **not** integrate, copy, or bundle source/artwork until commercial rights & entitlement are verified. Visual inspiration only. | N/A (not shipped) |
| 3 | **Bookshelf** | **INTEGRATE (Community Package)** | Complete Community implementation from **`@designcodeio/threeui@1.2.0`** (`BookshelfScene` — backed by `bookshelfRenderer.js` + isolated `three165`), **not** the incomplete DOCX snippet | Direct React client component (`next/dynamic` `ssr: false`) + `IntersectionObserver` lazy mount (single instance per page — see §5.3) |
| 4 | **Gallery Heading** | **BUILD BRANDED REPLACEMENT** | Do **not** blindly follow `Skill.md` (which conflicts with the DOCX HTML). Design a bespoke **BOOK AUTHOR** editorial heading without unverified hover/multi-variant behavior. | Native React + Tailwind + GSAP ScrollTrigger (zero iframe, zero WebGL) |
| 5 | **Character Filmstrip** *(Filmstrip only; Wave excluded)* | **INTEGRATE (Adapted)** | Separate adapted **BOOK AUTHOR** filmstrip preserving pointer, wheel, keyboard, focus, and idle-loop behavior; replace portraits with academic book covers. `CharacterWave` excluded. | Native scoped React client component or sandboxed `<iframe>` (recommended: **adapted scoped React client component** for clean Supabase props + Lenis-safe wheel handling — see §5.5) |

---

## 2. Final Component Architecture

### 2.1 High-Level Architecture Diagram

```mermaid
flowchart TD
    Shell["Next.js 16 App Router Shell (app/layout.tsx)"]
    Fonts["next/font/google (Editorial Serif + Sans + Mono)"]
    Lenis["Lenis Smooth Scroll Provider (Client)"]
    GSAP["GSAP + ScrollTrigger (Client, @gsap/react)"]
    DataLayer["Catalog Data Adapter (Static Sample Data -> Future Supabase Read Layer)"]

    Shell --> Fonts
    Shell --> Lenis
    Lenis --> GSAP

    GSAP --> S1["1. Flagship Showcase (Adapted Bestsellers Book Showcase)\nDOM + CSS 3D · Dynamic Import · No External Hotlinks"]
    GSAP --> S2["2. Editorial Section Heading (Branded Gallery Heading)\nNative React + Typography + GSAP · Replaces Conflicting Spec"]
    GSAP --> S3["3. Interactive Bookshelf (BookshelfScene)\n@designcodeio/threeui@1.2.0 · three165 Isolated WebGL\nLazy-Mounted via IntersectionObserver"]
    GSAP --> S4["4. Monograph Filmstrip (Adapted Character Filmstrip)\nDOM + CSS 3D · Book Covers · Lenis-Safe Wheel/Keys"]

    DataLayer --> S1
    DataLayer --> S4
    DataLayer -. "Future Asset/Metadata Swap Gate" .-> S3

    Excluded["EXCLUDED: Ashen Press\n(No code, no FromSoftware/Higgsfield assets)"]
    ExcludedWave["EXCLUDED: Character Wave"]
```

### 2.2 Proposed Directory Layout (Future Implementation — Respects Existing Repo Root)

This repository uses root `app/` (no `src/` directory). Keep reference docs untouched and organize future code cleanly:

```text
book-author/
├── app/
│   ├── layout.tsx                    # Fonts, metadata, Lenis/GSAP client provider
│   ├── globals.css                   # Tailwind v4 tokens + @designcodeio/threeui/style.css import (scoped)
│   └── page.tsx                      # Server Component shell composing lazy-loaded sections
├── components/
│   ├── providers/
│   │   └── SmoothScrollProvider.tsx  # Lenis + GSAP ScrollTrigger sync (prefers-reduced-motion aware)
│   ├── showcase/
│   │   ├── BookShowcase.tsx          # Adapted Bestsellers Book Showcase (or iframe host)
│   │   └── book-showcase.module.css  # Scoped CSS 3D book layers (zero global resets)
│   ├── bookshelf/
│   │   ├── BookshelfMount.tsx        # Client lazy-mount wrapper (IntersectionObserver + dynamic ssr:false)
│   │   └── BookshelfErrorBoundary.tsx# WebGL failure / fallback UI
│   ├── editorial/
│   │   └── EditorialHeading.tsx      # Branded Gallery Heading replacement (GSAP + typography)
│   ├── filmstrip/
│   │   ├── BookFilmstrip.tsx         # Adapted Character Filmstrip for academic book covers
│   │   └── book-filmstrip.module.css # Scoped CSS 3D filmstrip (accessible typography)
│   └── ui/
│       └── SampleCoverArt.tsx        # Clearly labeled temporary sample covers (SVG/Canvas)
├── lib/
│   ├── catalog/
│   │   ├── types.ts                  # Typed interfaces compatible with future Supabase schema
│   │   └── sample-catalog.ts         # Explicitly flagged placeholder/sample records (no fabricated real books)
│   └── hooks/
│       └── useInViewportMount.ts     # Shared IntersectionObserver + visibilitychange gate
├── public/
│   └── assets/
│       └── sample-covers/            # Approved temporary local images only (no hotlinks)
└── docs/
    ├── reference/
    │   └── Bestsellers Book Showcase.docx  # UNTOUCHED ORIGINAL
    ├── THREEUI_SOURCE_AUDIT.md
    └── THREEUI_INTEGRATION_PLAN.md         # This file
```

---

## 3. Verified `@designcodeio/threeui@1.2.0` Package Inspection

Inspected directly from `node_modules/@designcodeio/threeui/` (read-only):

### 3.1 Relevant Package Exports (`lib-dist/index.d.ts`)

| Export | Entrypoint | Underlying Source | Relevant to BOOK AUTHOR? |
|---|---|---|---|
| `BookshelfScene` | `@designcodeio/threeui` or `/components/BookshelfScene` | `lib-dist/shaders/bookshelf/BookshelfScene.js` + `bookshelfRenderer.js` | **YES — Primary Bookshelf choice** |
| `CompleteShelfLandingPage` | `@designcodeio/threeui` or `/components/CompleteShelfLandingPage` | `LandingPageFrame` → `lib-dist/assets/landing-pages/complete-shelf-v2.html` (`900,296` B) | Optional reference only (full landing page in iframe; heavier & less composable) |
| `BestsellersBookShowcase` | `@designcodeio/threeui` or `/components/BestsellersBookShowcase` | `LandingPageFrame` → `lib-dist/assets/landing-pages/bestsellers-book-showcase.html` (`3,546,441` B) | **No** — 3.5 MB static HTML with hardcoded Codex/Claude/Cursor content; we are building a separately adapted version |
| `CharacterFilmstrip` | `@designcodeio/threeui` or `/components/CharacterFilmstrip` | `CharacterCarousel` (`variant="filmstrip"`) | Reference only — we are building a separately adapted version with academic book covers |
| `CharacterWave` / `CharacterCarousel` | `@designcodeio/threeui` | `CharacterCarousel` | **Excluded** |
| `GalleryHeading` | `@designcodeio/threeui` or `/components/GalleryHeading` | `NeuformIsolatedEffects` (`rising-diagonal`, `falling-diagonal`, `horizontal-sweep`, `vertical-loop`) | Reference only — user chose a branded editorial heading instead |
| `AshenPress` | **NOT EXPORTED** | Absent from Community v1.2.0 | **Excluded** |

### 3.2 `BookshelfScene` & `bookshelfRenderer.js` Verification

- **Component Props (`BookshelfScene.d.ts`):**
  ```ts
  export type BookshelfSceneProps = { className?: string };
  export declare function BookshelfScene({ className }: BookshelfSceneProps): React.JSX.Element;
  ```
- **Underlying Renderer API (`bookshelfRenderer.d.ts`):**
  `createBookshelfRenderer(host, canvas, callbacks?)` returns:
  `ready: Promise<void>`, `resize()`, `open()`, `openSelected()`, `close()`, `previousVolume()`, `nextVolume()`, `toggle()`, `previousPage()`, `nextPage()`, `dispose()`.
  *(Note: `BookshelfScene.js` only forwards `{ onReady, onError }` and does not expose those imperative controls as React props/refs.)*
- **File Completeness:** `bookshelfRenderer.js` is **`802,861` bytes / `2,137` lines**, fully self-contained, with **0 external network URLs**.
- **Isolated Three.js Addon Shims (`lib-dist/shaders/bookshelf/three165/`):**
  - `OrbitControls.js`
  - `RoomEnvironment.js`
  - `RoundedBoxGeometry.js`
  - `RectAreaLightUniformsLib.js`
  All 4 import from `"three165"` (NOT bare `"three"`).
- **2 Embedded WebP Atlases Verified (`bookshelfRenderer.js` `L240`):**
  1. **Cover Artwork Atlas:** `image/webp` (`VP8`), **`3584 × 768`** (`440,958` bytes decoded) — 7 contiguous `512 × 768` (2:3) cover slots.
  2. **Walnut Wood Texture Atlas:** `image/webp` (`VP8`), **`512 × 1024`** (`92,864` bytes decoded).
- **7 Exact Book Records Verified in `bookshelfRenderer.js`:**

  | Vol | `id` | `title` | `discipline` | `binding` | Color / Foil |
  |---|---|---|---|---|---|
  | I | `codex` | Codex | Agentic craft | Ultramarine cloth · copper foil | `#182a43` / `#c87046` |
  | II | `claude-code` | Claude Code | Contextual reasoning | Burnt-orange cloth · antique-gold foil | `#c24d24` / `#efc16d` |
  | III | `cursor` | Cursor | Directed editing | Citron cloth · black gloss foil | `#afc400` / `#171a16` |
  | IV | `antigravity` | Antigravity | Spatial systems | Cobalt cloth · cool-silver foil | `#1537a1` / `#dbe8f1` |
  | V | `figma` | Figma | Collaborative form | Vermilion cloth · rose-gold foil | `#c83222` / `#efb0aa` |
  | VI | `framer` | Framer | Interactive composition | Coral cloth · copper foil | `#da3b2f` / `#ff8eab` |
  | VII | `xcode` | Xcode | Native making | Icy-cyan cloth · aluminum foil | `#78a7bd` / `#e4e7e5` |

  > **Branding Flag:** All 7 embedded volumes inside `@designcodeio/threeui@1.2.0` are **software/tool manuals** (matching the ThreeUI Community demo), **not** BOOK AUTHOR academic publications. Keep this clearly labeled as an interactive Community showcase during early integration, and plan a later licensed-atlas/metadata fork or replacement once approved BOOK AUTHOR covers are supplied (see §6).

- **DOM Scoping, Cleanup & Lifecycle Audit (`bookshelfRenderer.js`):**
  - `document.getElementById`: **`0`**
  - `host.querySelector` (`y.querySelector`): **`31`**
  - `document.querySelector`: **`1`** — specifically `document.querySelector(".detail-controls .microcopy")`. **Implication:** Safe for **one** mounted `BookshelfScene` per page; do **not** mount multiple instances simultaneously or reuse `.detail-controls .microcopy` elsewhere in the DOM.
  - `dispose` occurrences: **`8`** (full teardown returned as `_n`)
  - `addEventListener` / `removeEventListener`: **`32` / `22`** (10 listeners are likely bound to elements discarded or handled inside `_n`/controls — verify during dev-mode StrictMode testing)
  - `requestAnimationFrame` / `cancelAnimationFrame`: **`2` / `3`**
  - `webglcontextlost`: **`2`** (handled); `webglcontextrestored`: **`0`** (not handled — host error boundary / remount button recommended!)
  - `visibilitychange`: **`2`** (pauses when tab hidden)
  - `prefers-reduced-motion`: **`1`** (disables damping & adjusts motion)
  - `wheel` listener: `y.addEventListener("wheel", vr, { passive: false })` (**must coordinate with Lenis!**)
  - **Stylesheet check (`@designcodeio/threeui/style.css`, `72,923` B):** **0 global `html`/`body`/`*` resets**; contains 6 scoped `.bookshelf*` rules.

---

## 4. Package Dependency Strategy & Three.js Compatibility Matrix

### 4.1 Installed Dependencies — No Arbitrary Installs Required

All required packages are **already present** in [`package.json`](file:///c:/Users/satya/Projects/book-author/package.json). **Do NOT install additional Three.js versions, R3F packages, or duplicate animation libraries.**

| Package | Installed Version | Role in BOOK AUTHOR | Action |
|---|---|---|---|
| `next` | `16.5.3` | App Router framework (`cacheComponents: true`, `partialPrefetching: true`, Turbopack) | Keep as-is; add `transpilePackages: ["@designcodeio/threeui"]` only if Turbopack requires it during build verification |
| `react` / `react-dom` | `19.3.1` | UI runtime (StrictMode double-mounts effects in dev) | Keep as-is |
| `tailwindcss` / `@tailwindcss/turbopack` | `4.3.3` | Utility styling & design tokens | Keep as-is |
| `typescript` | `^5` | Type safety | Keep as-is |
| `gsap` / `@gsap/react` | `^3.15.1` / `^2.1.2` | Editorial reveals, `EditorialHeading`, section choreography, ScrollTrigger | Keep as-is |
| `lenis` | `^1.3.32` | Smooth scroll synced to GSAP ticker | Keep as-is (requires `data-lenis-prevent` on interactive wheel containers!) |
| `@designcodeio/threeui` | `^1.2.0` | Supplies `BookshelfScene` + `style.css` + isolated `three165` | Keep pinned to `^1.2.0` |
| `three` / `@types/three` | `^0.188.0` | Root Three.js peer (also used if custom R3F/WebGL work is added later) | Keep as-is — **do not downgrade** |
| `@react-three/fiber` / `@react-three/drei` | `^9.8.2` / `^10.7.9` | Already installed; **not required** for any of the 4 active components | Leave untouched (do not force-wrap vanilla ThreeUI scenes in R3F) |
| `@supabase/ssr` / `@supabase/supabase-js` | `^0.12.7` / `^2.121.0` | Future dynamic catalog & Storage media | Keep unused until DB phase is authorized |
| `lucide-react` / `clsx` / `tailwind-merge` | `^1.97.0` / `^2.1.1` / `^3.7.3` | UI icons & class composition | Keep as-is |

### 4.2 Three.js Compatibility & Peer Dependency Matrix

| Source / Package | Required / Declared Three.js | Installed Resolution | Status & Notes |
|---|---|---|---|
| `@designcodeio/threeui@1.2.0` `peerDependencies.react` | `>=18 <20` | `19.3.1` | **PASS** |
| `@designcodeio/threeui@1.2.0` `peerDependencies.react-dom` | `>=18 <20` | `19.3.1` | **PASS** |
| `@designcodeio/threeui@1.2.0` `peerDependencies.three` | `>=0.149 <1` | `0.188.0` | **PASS** |
| `BookshelfScene` (`bookshelfRenderer.js`) | `npm:three@0.165.0` (aliased as `three165`) | `node_modules/three165` (`0.165.0`) | **PASS — Isolated!** Does not touch root `three@0.188.0` |
| Other Community components (unused) | `npm:three@0.128.0` (aliased as `three128`) | `node_modules/three128` (`0.128.0`) | **Unused / Tree-shaken** (import sub-path `@designcodeio/threeui/components/BookshelfScene` to avoid pulling unused barrels!) |
| Ashen Press (DOCX) | `three@0.181.0` (unpkg CDN) | N/A | **EXCLUDED** — no CDN importmap introduced |
| Bestsellers / Gallery Heading / Character Filmstrip | None | N/A | **Zero Three.js dependency** |

> **Sub-path Import Optimization:** Prefer importing `BookshelfScene` via `@designcodeio/threeui/components/BookshelfScene` (verify with Turbopack/TS during implementation) instead of the root barrel `@designcodeio/threeui`, so the bundler never pulls `three128` or unrelated Community shaders into the client chunk.

> **Next.js 16 Turbopack + `cacheComponents` Verification Checklist (for implementation phase):**
> - Confirm Turbopack resolves `"three165"` inside `node_modules/@designcodeio/threeui/lib-dist/shaders/bookshelf/bookshelfRenderer.js`.
> - Wrap `BookshelfScene` in a `"use client"` component using `next/dynamic(..., { ssr: false })` so WebGL/DOM globals never execute during SSR or Cache Component pre-rendering.
> - Confirm `React 19 StrictMode` double-mount cleanly releases the first WebGL context and does not leave duplicate listeners or blank canvases.

---

## 5. Component-by-Component Integration Methods

### 5.1 Component 1 — Bestsellers Book Showcase (Adapted)

- **Reference source:** DOCX `L3–L1873` (original preserved untouched).
- **Method:** **Adapted React Client Component + CSS Module** (`components/showcase/BookShowcase.tsx` + `book-showcase.module.css`), **no iframe required** once rewritten into scoped React JSX/CSS — **OR** keep a sandboxed local `public/` HTML iframe **only** if exact byte-for-byte original CSS isolation is temporarily preferred.
  - **Recommended:** Adapted React + CSS Module so that:
    1. Book metadata (title, subtitle, kicker, synopsis, chapters/notes, publication year, cover color, cover image/video) flows cleanly via TypeScript props (`CatalogVolume[]`) ready for future Supabase wiring.
    2. `document.body.dataset.mode` and global `overflow: hidden` locks are eliminated — detail state lives in React state / `data-mode` on the **section root element**, never on `<body>`.
    3. Duplicate `font-size: 14px;` CSS quirk, un-cleared `700ms` focus timers, and missing `removeEventListener` cleanup are fixed cleanly.
    4. All **6 external Supabase URLs are stripped** (zero hotlinking).
- **Preserve:** Editorial dark earth-toned atmosphere (adapted to BOOK AUTHOR brand tokens), 3D angled book stack (`perspective: 1400px`, `preserve-3d`, page block striations, 4 fanned page leaves), pointer parallax, hover lift + badge, click-to-open detail view with `rotateY(-29deg)` front cover and pointer-tracked detail yaw/pitch, `Escape` close + focus return, save/reading-list toggle (in-memory initially, Supabase later), and `prefers-reduced-motion` handling.
- **Note on `.blossom-field`:** Optional subtle academic motif replacement (or disable/replace with understated dust motes/paper grain) so visuals match a scholarly press rather than a spring cherry-blossom film poster.
- **Dynamic loading:** Import lazily if placed below the fold; if used as the primary hero, SSR the static book frame shell and hydrate interactions cleanly.

### 5.2 Component 2 — Ashen Press (EXCLUDED)

- **Decision:** **Do not integrate.** Do not copy HTML, JS, GLSL, or any of the 20 embedded WebP art plates/marks into `app/`, `components/`, or `public/`.
- **Permitted use:** Design inspiration only (e.g., warm kraft/paper palette tones, serif editorial typography contrast, tactile cloth-and-foil materiality ideas, torn-paper panel mood).
- **Re-entry gate (if ever reconsidered):** Written commercial license verification from the rights holder + 100% original BOOK AUTHOR artwork & volume metadata + self-hosted pinned Three.js (no `unpkg.com`).

### 5.3 Component 3 — Bookshelf (`@designcodeio/threeui@1.2.0`)

- **Method:** **Direct Community package import** inside a dedicated client wrapper (`components/bookshelf/BookshelfMount.tsx`):
  - Import CSS once: `@designcodeio/threeui/style.css` (zero global resets confirmed).
  - Lazy-load component via `next/dynamic(() => import("@designcodeio/threeui/components/BookshelfScene").then(m => m.BookshelfScene), { ssr: false, loading: () => <BookshelfSkeleton /> })`.
  - Gate mounting with `useInViewportMount` (`IntersectionObserver`, `rootMargin: "250px"`): mount when approaching viewport, **keep mounted** while user interacts, optionally unmount only if scrolled far out of view (preventing constant expensive PMREM re-bakes on micro-scrolls!).
  - Wrap container with `data-lenis-prevent` (or explicit wheel-intent guard — see §8.2) so `OrbitControls` & shelf wheel scrolling do not fight Lenis.
  - Wrap with `BookshelfErrorBoundary` to display a clean static academic shelf fallback if WebGL fails or triggers `webglcontextlost`.
- **Single-instance rule:** Because `bookshelfRenderer.js` runs `document.querySelector(".detail-controls .microcopy")` once and mounts 30 hardcoded `id="..."` hooks, render **at most one `BookshelfScene` per page**.
- **Do NOT** copy the incomplete `BookshelfScene.tsx` snippet from the DOCX.
- **Note on volume content:** Community `BookshelfScene` renders its 7 baked developer-tool volumes (`Codex`, `Claude Code`, `Cursor`, `Antigravity`, `Figma`, `Framer`, `Xcode`). Because `bookshelfRenderer.js` embeds the cover atlas internally, **label this section transparently** during the preview/prototype phase or replace the atlas only in a controlled fork once BOOK AUTHOR's 7 approved `512 × 768` covers are supplied.

### 5.4 Component 4 — Gallery Heading (Branded Editorial Replacement)

- **Decision:** Do **not** blindly implement the DOCX `Gallery Heading` HTML or its conflicting `Skill.md` claims.
- **Method:** **Native React + Tailwind v4 + GSAP** component (`components/editorial/EditorialHeading.tsx`):
  - Expressive academic publishing typography using `next/font/google` (high-contrast editorial serif + tracked sans kicker + monospace catalog index).
  - Subtle **verified** motion only: GSAP `ScrollTrigger` masked line reveal, hairline rule draw, optional gentle scroll-linked parallax on decorative geometric/foil plates (pure CSS/SVG, zero Canvas 2D `shadowBlur` hitch, zero unverified auto-spin loop, zero `GRAINIENT.SUPPLY` branding).
  - Supports props: `eyebrow`, `titleLines`, `subtitle`, `catalogTag`, `theme` (`"light" | "dark"`), `align`.
  - Respects `prefers-reduced-motion` natively via `gsap.matchMedia()`.
  - Zero iframe, zero WebGL, zero external assets, instant SSR.

### 5.5 Component 5 — Character Filmstrip (Adapted — Filmstrip Only)

- **Reference source:** DOCX `L4603–L5045` (`character-filmstrip.html`). **`CharacterWave` is excluded.**
- **Method:** **Adapted React Client Component + CSS Module** (`components/filmstrip/BookFilmstrip.tsx` + `book-filmstrip.module.css`), **or** sandboxed `<iframe>` if isolating the raw HTML initially.
  - **Recommended:** Adapted React + CSS Module so that:
    1. Cards render **academic book covers** (`aspect-ratio: 0.67–0.72` matches book proportions naturally!) with title, author/editor label (placeholder until supplied), imprint/series tag, and catalog number — **replacing** all 4 portrait JPEGs and team bios (`Sophie Lee`, `Marcus Thorne`, `Julian Hong`, `Elena Rossi`).
    2. All dynamic strings render via React JSX (never `innerHTML`, avoiding XSS with future Supabase data).
    3. **Preserves original behavior:** circular `wrappedDelta` math, exponential focus curve `exp(-distance² * 1.28)`, pointer scrub + radial spotlight (`--pointer-x`), focused-card tilt, click/focus `moveTo` shortest path, `ArrowLeft/ArrowRight/ArrowUp/ArrowDown` navigation (scoped to component focus via `onKeyDown`, **not** global `window`!), and gentle `3600ms` idle drift loop.
    4. **Fixes Lenis/scroll-jacking conflict:** Wheel handler only intercepts **horizontal** wheel deltas (`Math.abs(deltaX) > Math.abs(deltaY)`) or vertical wheel when the user explicitly engages the filmstrip (e.g., focused/Shift+wheel or drag) — allowing smooth vertical page scrolling! Add accessible Prev/Next buttons + pause toggle.
    5. **Fixes accessibility bugs from original source:** Raises `.role`/subtitle font size from `5–7px` to readable `>= 10–11px`, pauses `requestAnimationFrame` on `document.hidden` and off-screen (`IntersectionObserver`), stops idle drift when `prefers-reduced-motion: reduce`, and cleans up all listeners + `cancelAnimationFrame` on unmount.

---

## 6. Asset Inventory & Replacement Strategy

### 6.1 Complete Inventory of All 6 External Media URLs (Bestsellers Book Showcase — DO NOT HOTLINK)

All 6 URLs below come from `docs/reference/Bestsellers Book Showcase.docx` and point to a third-party ThreeUI Supabase Storage bucket (`ublctyddhtbgaersvxxb.supabase.co`). **None of these URLs may be hotlinked or fetched in the BOOK AUTHOR app.**

| # | DOCX Book Key | DOCX Line | Media Type | Exact External URL (Inventoried for Removal) | Status |
|---|---|---|---|---|---|
| 1 | `codex` | `L1384` | Cover JPG | `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/eafc13621b9605d30356b7d4396072b2593a46e0c47c96d17ba60ca03d98f925.jpg` | **DO NOT HOTLINK — Replace** |
| 2 | `codex` | `L1394` | Motion MP4 | `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/6b3318cc6a7da610e3a55369131b20a2419cda826d558da09da284f09582956d.mp4` | **DO NOT HOTLINK — Replace or omit video** |
| 3 | `claude` | `L1415` | Cover JPG | `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/99df6a45ad1f9dd7e47b65c064df0ae58c7c22069fadd9aa896754c3bad27123.jpg` | **DO NOT HOTLINK — Replace** |
| 4 | `claude` | `L1425` | Motion MP4 | `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/76a7b0b20e4992f91bb5febf2fa8edd2d33fd4b7bb0cda5f8ae0fffdff9d5a7e.mp4` | **DO NOT HOTLINK — Replace or omit video** |
| 5 | `cursor` | `L1446` | Cover JPG | `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/5f73c2c9094bbeef04fdc241909a4672235142882112ec15c6d130f89bf5fd16.jpg` | **DO NOT HOTLINK — Replace** |
| 6 | `cursor` | `L1456` | Motion MP4 | `https://ublctyddhtbgaersvxxb.supabase.co/storage/v1/object/public/threeui-media/scene-images/embedded/aabcdc51e4d9f6c4cbf6656bbd3447d6b50814507395f9e5bd0efecd7c1b22b3.mp4` | **DO NOT HOTLINK — Replace or omit video** |

### 6.2 Other External / Embedded Assets Disposition

| Component | Asset | Disposition |
|---|---|---|
| **Ashen Press** | 10 `FromSoftware` art plates + 10 colophon marks + `unpkg` Three.js `0.181.0` + Google Fonts | **DO NOT COPY / EXCLUDED** |
| **Bookshelf (`@designcodeio/threeui@1.2.0`)** | 1× `3584×768` cover atlas + 1× `512×1024` walnut atlas (embedded MIT Community asset) | Permitted for Community package integration; plan future replacement of the 7-slot cover atlas (`7 × 512×768` WebP) when approved BOOK AUTHOR covers arrive |
| **Gallery Heading (DOCX)** | `GRAINIENT.SUPPLY` procedural canvas text & artwork | **REPLACED** with bespoke branded `EditorialHeading` (zero external assets) |
| **Character Filmstrip (DOCX)** | 4 embedded portrait JPEGs (`sophie`, `marcus`, `julian`, `elena`) | **REPLACED** with temporary original sample book covers |

### 6.3 Temporary Sample Cover Strategy (Zero Fabricated Published Books)

Until approved book assets and real editorial catalog data are supplied:
- Use **clearly labeled typographic/geometric sample covers** generated procedurally as clean local SVG/CSS/Canvas textures (aspect ratio **`2:3`**, matching both `BookShowcase` `.672:1` and `Bookshelf` `512×768`, and compatible with `BookFilmstrip` `.72:1`).
- Use **explicit placeholder labels** (e.g., `"Sample Monograph · Vol. I"`, `"Edition Title Pending"`, `"Academic Series Placeholder"`) — **never** invent fake real-world authors, fake ISBNs, fake reviews, fake publishers, or fake citation counts.
- Centralize all sample items inside `lib/catalog/sample-catalog.ts` conforming to a strict `CatalogVolume` TypeScript interface (`id`, `slug`, `title`, `subtitle`, `seriesLabel`, `volumeNumber`, `authorLabel`, `year`, `discipline`, `synopsis`, `keyTopics`, `coverUrl`, `motionVideoUrl?`, `coverPalette`, `isSamplePlaceholder: true`), so swapping to **Supabase** later requires only replacing the data loader — zero UI rewrites.
- **Cover video policy:** Treat cover `<video>` as an **optional enhancement** (`motionVideoUrl?: string`). Static high-res `2:3` covers render cleanly with CSS 3D lighting and parallax when no approved video exists.

### 6.4 Future Asset Delivery Spec (For Editorial Team)

| Surface | Format | Dimensions / Aspect | Max Target Size |
|---|---|---|---|
| Flagship Showcase cover | WebP / JPG (AVIF optional) | `1024 × 1536` (`2:3`) | `<= 250 KB` each |
| Flagship Showcase motion loop (optional) | MP4 (H.264, muted, loop, no audio) | `720 × 1080` (`2:3`), `4–8s` | `<= 2.5 MB` each |
| Monograph Filmstrip cover | WebP / JPG | `640 × 960` (`2:3`) | `<= 120 KB` each |
| Future Bookshelf custom atlas | WebP | `3584 × 768` (7 slots × `512 × 768`) | `<= 500 KB` total |

---

## 7. Licensing & Attribution Requirements

| Resource / Dependency | License | Compliance Requirement for BOOK AUTHOR |
|---|---|---|
| `@designcodeio/threeui@1.2.0` (Community) | **MIT** (`Copyright (c) 2026 Meng To`) | Retain license attribution in repo notices / third-party credits when bundling or adapting Community code (`BookshelfScene`, patterns adapted from `BestsellersBookShowcase` / `CharacterFilmstrip`). |
| `three` (`0.188.0`) & `three165` (`0.165.0`) | **MIT** | Standard open-source attribution retained via `node_modules` / notices. |
| ThreeUI bundled fonts (`Instrument Serif`, `Newsreader`, `Fragment Mono`, `Lexend`, `Onest`) | **SIL OFL 1.1** | If used via `next/font/google` or self-hosted, respect OFL 1.1 (no selling font files standalone; preserve notices if redistributed). |
| **Ashen Press** (DOCX) | **Unverified** (absent from Community MIT package) | **BLOCKED.** Do not ship code or assets. |
| **Ashen Press art plates** (`FromSoftware` / `Higgsfield · GPT Image 2`) | **Third-party game IP** | **PROHIBITED.** Must never be included in BOOK AUTHOR. |
| **Bestsellers external Supabase URLs** (`ublctyddhtbgaersvxxb.supabase.co`) | **Excluded from ThreeUI MIT** per `ASSET-LICENSES.md` | **DO NOT HOTLINK or redistribute.** Replace completely. |
| **Gallery Heading `GRAINIENT.SUPPLY`** branding | **Third-party brand** | **REMOVED.** Replaced by bespoke BOOK AUTHOR `EditorialHeading`. |
| **Codex / Claude Code / Cursor / Figma / Framer / Xcode** placeholder copy | **Third-party trademarks** | Replace in adapted `BookShowcase` and `BookFilmstrip`; document clearly if Community `BookshelfScene` retains its built-in 7-volume demo atlas during development. |
| Future **Supabase** & **approved book covers** | Project-owned / author-licensed | Verify publishing/display rights before upload. |

---

## 8. Responsive, Accessibility & Performance Strategy

### 8.1 Responsive Breakpoints

| Breakpoint | Book Showcase | Editorial Heading | Bookshelf (WebGL) | Book Filmstrip |
|---|---|---|---|---|
| **Desktop (`>= 1024px`)** | 3 overlapping angled 3D books; split detail view (book left, panel right) | Full editorial scale, hairline rules, subtle scroll parallax | Full interactive 3D shelf, orbit/pan/inspect, hover labels | Horizontal fanned 3D arc (`ew-resize`) |
| **Tablet (`650px – 1023px`)** | Slightly tighter spread; stacked detail drawer below book (`<= 900px`) | Scaled serif display, balanced margins | Responsive `ResizeObserver` camera framing, touch rotate | Narrower horizontal arc, generous card spacing |
| **Mobile (`< 650px`)** | Focused hero book + horizontal swipe/tap switcher + bottom sheet detail | Clean stacked vertical rhythm | Static fallback poster option if low-end GPU; full touch inspect when mounted | Vertical serpentine stack (`ns-resize`) with explicit Prev/Next buttons |

### 8.2 GSAP + Lenis + Interactive Component Coordination

- **Single animation clock:** Sync `Lenis` raf updates into `gsap.ticker` (`gsap.ticker.add(...)` + `gsap.ticker.lagSmoothing(0)`) inside `SmoothScrollProvider.tsx` — avoids competing scroll/rAF loops.
- **Wheel-event isolation:**
  - `BookshelfScene`: Mark host container with `data-lenis-prevent` (and keep clear top/bottom vertical page margins + a `"Scroll page"` affordance) so users don't get trapped zooming/panning mid-page.
  - `BookFilmstrip`: Only hijack wheel when horizontal (`|deltaX| > |deltaY|`) or while actively focused/Shift-scrolled; vertical wheel scrolls the page normally through Lenis!
  - `BookShowcase`: Never lock `document.body.style.overflow = "hidden"` globally — if detail panel is open on desktop, trap scroll only inside the panel via `data-lenis-prevent` + `overscroll-behavior: contain`.
- **Keyboard focus scoping:** Bind `ArrowLeft`/`ArrowRight`/`Escape`/`Space` on focused component containers (`onKeyDown`), **not** unconditionally on `window`, so components never steal keys from each other or page navigation.

### 8.3 Performance & Memory Budgets

| Control | Target / Rule |
|---|---|
| **Active WebGL contexts** | **Max 1** on the landing page (`BookshelfScene` only — Ashen Press excluded!) |
| **Lazy loading** | `next/dynamic(..., { ssr: false })` + `IntersectionObserver` (`rootMargin: "250px"`) for `BookshelfScene` and below-the-fold heavy animations |
| **Background tab pausing** | Pause `BookFilmstrip` rAF, optional `BookShowcase` videos, and `GSAP`/`Lenis` work when `document.hidden` (`visibilitychange`) |
| **Pixel ratio cap** | `Math.min(window.devicePixelRatio, 2)` (already enforced in `BookshelfScene`) |
| **Bundle hygiene** | Import `@designcodeio/threeui/components/BookshelfScene` sub-path; never bundle the 3.5 MB `bestsellers-book-showcase.html` or unused `three128` shaders |
| **Font loading** | Load typography via `next/font/google` in `app/layout.tsx` (zero layout shift, zero runtime Google Fonts `<link>` tags) |
| **Reduced motion** | Respect `prefers-reduced-motion: reduce` across **every** component: disable parallax/idle drift/video autoplay, use `gsap.matchMedia()`, keep transitions instant/fade-only |
| **Fallback & Resilience** | Wrap `BookshelfScene` in an ErrorBoundary + `webglcontextlost` recovery notice with a clean retry button |

---

## 9. Phased Development Sequence (Not Started — Awaiting Approval)

| Phase | Scope | Key Verification Gate |
|---|---|---|
| **Phase 1 — Foundation & Tokens** | Configure `next/font/google` in `app/layout.tsx`, BOOK AUTHOR editorial palette & Tailwind v4 tokens in `app/globals.css`, `SmoothScrollProvider` (Lenis + GSAP ticker), `lib/catalog/types.ts` & `sample-catalog.ts`, `SampleCoverArt.tsx`, `useInViewportMount.ts`. | `npm run build` + `npm run lint` pass; zero console errors; reduced-motion verified. |
| **Phase 2 — Branded Editorial Heading** | Build `EditorialHeading.tsx` with GSAP ScrollTrigger reveal (replacing conflicting Gallery Heading). | Responsive desktop/tablet/mobile check; reduced-motion snap verified. |
| **Phase 3 — Adapted Book Showcase** | Build `BookShowcase.tsx` + `book-showcase.module.css` using temporary `2:3` sample covers (zero external Supabase URLs, zero `body` mutations, scoped focus/keyboard/timers). | Hover, open, tilt, detail scroll, `Escape` focus return, save toggle, resize & mobile layout verified. |
| **Phase 4 — Adapted Monograph Filmstrip** | Build `BookFilmstrip.tsx` + `book-filmstrip.module.css` (Filmstrip variant only; academic book covers; Lenis-safe wheel; accessible font sizes; off-screen rAF pause). | Pointer scrub, click/focus wrap, horizontal wheel + vertical page scroll coexistence, arrow keys, idle drift & reduced-motion verified. |
| **Phase 5 — Community Bookshelf Integration** | Integrate `@designcodeio/threeui@1.2.0` `BookshelfScene` via `BookshelfMount.tsx` (`dynamic ssr:false`, `IntersectionObserver`, `data-lenis-prevent`, `BookshelfErrorBoundary`). Check `transpilePackages` & `three165` bundling under Next.js 16 Turbopack. | React 19 StrictMode double-mount, single WebGL context check, `dispose()` leak check, resize, `OrbitControls`/Lenis coexistence, mobile touch, WebGL-unavailable fallback verified. |
| **Phase 6 — Page Assembly & Audit** | Compose full landing page in `app/page.tsx` with cohesive pacing, navigation anchors, footer credits (including MIT/OFL notices), and Lighthouse/bundle audit. | Confirm zero external unverified hotlinks, zero Ashen Press code/assets, `three128` absent from client bundle, smooth 60fps scroll on desktop & mobile. |
| **Phase 7 — Future Content & Supabase Wiring *(Separate Approval)*** | Only when approved: design Supabase schema, upload approved BOOK AUTHOR book covers/optional MP4s, swap `sample-catalog.ts` for Supabase reads, and optionally produce a custom 7-volume Bookshelf atlas. | RLS policies, image optimization, and copyright sign-off verified. |

---

## 10. Open Sign-Off Items Before Starting Phase 1

1. **Bookshelf demo atlas during dev:** Confirm it is acceptable for the integrated Community `BookshelfScene` to temporarily display its built-in 7-volume ThreeUI atlas (labeled clearly as an interactive preview) until 7 approved BOOK AUTHOR `512 × 768` covers are ready for a custom atlas.
2. **Book Showcase hosting preference:** Confirm approval for the **adapted React + CSS Module** approach (recommended over a static iframe) since it keeps all content Supabase-ready, fixes cleanup/timers/Lenis conflicts, and eliminates all 6 external hotlinks.
3. **Typography direction:** Confirm preferred academic pairing via `next/font/google` (e.g., *EB Garamond* / *Instrument Serif* / *Newsreader* + *Inter* / *Geist* + *Geist Mono*).
4. **Phase 1 go-ahead:** Say the word when ready to begin Phase 1.
