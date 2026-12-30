# Phase 2 · Milestone 1 Report — Branded Editorial Heading

> **Date:** 2026-12-30
> **Milestone:** Phase 2 · Milestone 1 — Reusable `EditorialHeading` component
> **Files Created:**
> - [`src/components/sections/EditorialHeading.tsx`](file:///c:/Users/satya/Projects/book-author/src/components/sections/EditorialHeading.tsx)
> - [`src/components/sections/EditorialHeading.module.css`](file:///c:/Users/satya/Projects/book-author/src/components/sections/EditorialHeading.module.css)
> **Files Updated (Verification Preview):**
> - [`app/page.tsx`](file:///c:/Users/satya/Projects/book-author/app/page.tsx) *(mounted 3 `EditorialHeading` specimens for visual & scroll verification)*
> **Untouched:** Original [`Bestsellers Book Showcase.docx`](file:///c:/Users/satya/Projects/book-author/docs/reference/Bestsellers%20Book%20Showcase.docx), `package.json`, `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, Supabase, and all excluded components (*Ashen Press*, *Character Wave*).
> **Other homepage sections started?** No — stopped after Milestone 1.

---

## 1. Path & Architecture Note

The repository uses root `app/` and `components/` directories from Phase 1 (`tsconfig.json` maps `"@/*": ["./*"]`). To match the exact milestone requirement, `EditorialHeading` was created at **`src/components/sections/EditorialHeading.tsx`** with its co-located CSS Module **`src/components/sections/EditorialHeading.module.css`**, imported cleanly as `@/src/components/sections/EditorialHeading`.

---

## 2. Design Decisions

- **Academic Publishing House Aesthetic:** Restrained typographic hierarchy inspired by classical scholarly monographs — generous vertical rhythm, crisp hairline rules (`1px`), and subtle bronze/antique-gold accent segments (`48px–96px` fluid width).
- **Color Palette (Scoped CSS Custom Properties):**
  - Warm Ivory theme (`theme="ivory"`, default): charcoal ink `#1e1b17`, soft ink `#3a342c`, muted ink `#665d51`, bronze `#8c6a43`, deep bronze `#6b4e2e`, antique gold `#b6945b`, rule `rgba(30, 27, 23, 0.14)`.
  - Obsidian dark theme (`theme="obsidian"`): cream ink `#f1e8d7`, soft cream `#d7ccb8`, muted cream `#b0a38e`, antique gold `#b6945b` / `#d4ba89`, rule `rgba(241, 232, 215, 0.16)`.
- **Typography (Existing `next/font/google` Setup):**
  - **Headings & italic subtitle:** `Newsreader` (`--font-newsreader`, `font-optical-sizing: auto`, weight `400`, tight display tracking `-0.028em`).
  - **Body description:** `Inter` (`--font-inter`, `max-width: 60ch`, `line-height: 1.72`).
  - **Eyebrow & catalog tag:** `Geist Mono` (`--font-geist-mono`, uppercase, tracked `0.18em–0.22em`).
- **Component API (`EditorialHeadingProps`):**
  - `id?`, `eyebrow?`, `catalogTag?`, `title` (`string | readonly EditorialTitleLine[]` with per-line `italic` & `accent`), `subtitle?`, `description?`
  - `as?: "h1" | "h2" | "h3"` (default `"h2"`)
  - `size?: "display" | "section" | "compact"` (default `"section"`)
  - `align?: "left" | "center"` (default `"left"`)
  - `theme?: "ivory" | "obsidian"` (default `"ivory"`)
  - `rule?: "bottom" | "top" | "both" | "none"` (default `"bottom"`)
  - `className?`, `disableAnimation?: boolean`
- **No Unverified Gallery Heading Behavior:** Zero Canvas 2D ring, zero `GRAINIENT.SUPPLY` copy, zero auto-rotating loop, zero external images or third-party assets.
- **Zero Global CSS Selectors:** Every style rule lives inside `EditorialHeading.module.css` using scoped class names and CSS variables.

---

## 3. Animation Behavior & Technical Safeguards

- **GSAP + ScrollTrigger via `useGSAP`:** Uses `@gsap/react`'s `useGSAP` hook scoped to `rootRef`, ensuring automatic GSAP context reversion and ScrollTrigger cleanup on unmount (`mm.revert()`).
- **Choreography (`prefers-reduced-motion: no-preference`):**
  1. Bronze hairline accent rule draws cleanly via `scaleX: 0 → 1` (`0.85s`, `power2.out`).
  2. Eyebrow & catalog tag fade up subtly (`y: 10 → 0`, `0.65s`).
  3. Masked heading lines rise (`yPercent: 108 → 0`, `opacity: 0 → 1`, `0.88s`, `0.09s` stagger, `power3.out`). Descender clipping prevented via `.lineMask { padding-bottom: 0.08em; margin-bottom: -0.08em; }`.
  4. Subtitle & description fade up (`y: 14 → 0`, `0.72s`, `0.09s` stagger).
  5. `clearProps: "transform,opacity"` leaves clean final DOM styles.
  6. Centered rule fix: `.alignCenter .ruleAccent` positions horizontally via `left: calc(50% - var(--eh-accent-w) / 2)` instead of `transform: translateX(-50%)`, avoiding any jump or conflict with GSAP `scaleX`.
  7. Triggered once (`ScrollTrigger`: `start: "top 88%"`, `once: true`).
- **Reduced Motion (`prefers-reduced-motion: reduce`):** `gsap.matchMedia()` skips all reveal tweens; text and rules remain immediately visible at `opacity: 1`, `transform: none`, and `will-change` resets to `auto`.
- **Hydration Safety:** Server HTML renders fully visible markup (no inline SSR `opacity: 0` mismatch).

---

## 4. Build & Static Verification Results

All three checks exited with code **`0`**:

| Command | Result | Details |
|---|---|---|
| `npm run lint` | **PASS** | `eslint` — 0 errors, 0 warnings |
| `npx tsc --noEmit` | **PASS** | TypeScript strict mode — 0 errors |
| `npm run build` | **PASS** | Next.js `16.5.3` (Turbopack, Cache Components & Partial Prefetching enabled). Compiled in `1.28s`, TypeScript in `5.2s`, static prerender of `/` & `/_not-found` in `633ms`. |

---

## 5. Browser Verification Results (`http://localhost:3005`, production build)

Verified via headless Chrome DevTools browser agent on the production build (port `3000` was already occupied, so the test server ran on isolated port `3005` and was shut down after verification).

- **Console & Hydration:** Clean — **0 errors, 0 warnings, 0 React hydration mismatches** across desktop, tablet, and mobile.
- **Self-Hosted Fonts (`HTTP 200`):** All 4 `.woff2` files loaded cleanly from `/_next/static/media/...`. Computed styles confirmed:
  - `h1` (`display`): `Newsreader`, `84px` / `84.84px`, weight `400`, tracking `-2.352px`
  - `h2` (`section`, center): `Newsreader`, `60px` / `63px`, `text-align: center`
  - `h2` (`compact`, obsidian): `Newsreader`, `37.6px` / `41.36px`, `#f1e8d7`
  - `.subtitle`: `Newsreader` italic (`24px` display, `15.84px` compact)
  - `.description`: `Inter` (`15.12px` / `26px` display, `14px` compact)
  - `.eyebrow` & `.catalogTag`: `Geist Mono` uppercase (`10.37px` / `10px`, bronze `#8c6a43` on ivory, antique gold `#b6945b` on obsidian)
- **Visual & Scroll Reveal Check:**
  - All 3 specimens settled at `opacity: 1`, `transform: none` after scroll.
  - Descenders (`g`, `p`) clear with zero clipping.
  - Centered bronze rule accents aligned cleanly with zero jump/offset.
- **Responsive Checkframes:**
  - **Desktop (`1440×900`):** Balanced `max-w-6xl` spacing, zero horizontal overflow.
  - **Tablet (`768×1024`):** `h1` scales fluidly to `46.08px`, balanced layout, zero horizontal overflow.
  - **Mobile (`390×844`):** `h1` scales to `40px`, compact `h2` to `26px`, eyebrow/catalogTag metadata row stacks cleanly with `.metaSeparator` hidden (`max-width: 560px`). Zero horizontal overflow.

> **Minor non-component observation noted for later page assembly:** On `390px` mobile, the temporary demo `<header>` in `app/page.tsx` wraps `"BOOK AUTHOR"` and the `"PHASE 2 · MILESTONE 1"` pill onto two lines. The `EditorialHeading` component itself has no responsive issues.
>
> **Tooling note:** `evaluate_script` was blocked by environment policy, so font status, opacity/transform settlement, and layout dimensions were verified via network requests, `get_css_styles`, accessibility snapshots, and visual screenshots at `1440×900`, `768×1024`, and `390×844`.

---

## 6. Next Step

Phase 2 · Milestone 1 is complete and verified. **No other homepage sections or 3D hero code have been started.** Awaiting your review before proceeding to the next milestone (**Phase 3 — Adapted Book Showcase**).
