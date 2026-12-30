# Continuous Immersive 3D Academic Library Experience Plan — BOOK AUTHOR

> **Project:** BOOK AUTHOR — Academic Publishing House
> **Direction:** ONE connected, persistent React Three Fiber 3D academic library world driven by continuous mouse-wheel / Lenis scroll choreography.
> **Date:** 2026-12-30
> **Current Milestone Scope:** Zones **01–03** implemented first (*Grand Library Entrance → Research Gallery → Floating Book Gallery*) inside ONE shared `<Canvas>`. Zones **04–08** are architected here for subsequent milestones.
> **Client PDF Notice:** A repository-wide scan confirmed **no client PDF file is present** in this workspace yet (only [`docs/reference/Bestsellers Book Showcase.docx`](file:///c:/Users/satya/Projects/book-author/docs/reference/Bestsellers%20Book%20Showcase.docx)). No founder names, team bios, ethics policies, FAQs, or contact details may be fabricated until the approved client PDF is supplied.

---

## 1. Verified Technology Stack (Zero New Installs)

Inspected directly from `package.json` & `node_modules/`:

| Package | Version | Peer Compatibility | Role in 3D World |
|---|---|---|---|
| `next` | `16.5.3` | Turbopack + Cache Components | App Router host; dynamic client boundary (`ssr: false`) |
| `react` / `react-dom` | `19.3.1` | — | UI & R3F host |
| `three` / `@types/three` | `0.188.0` | — | Single canonical Three.js instance (no duplicate installs!) |
| `@react-three/fiber` | `9.8.2` | `react >=19 <19.4`, `three >=0.156` (**PASS**) | One persistent `<Canvas>` |
| `@react-three/drei` | `10.7.9` | `R3F ^9`, `react ^19`, `three >=0.159` (**PASS**) | `<Environment>`, `<Lightformer>`, `<Sparkles>` |
| `gsap` / `@gsap/react` | `3.15.1` / `2.1.2` | — | `ScrollTrigger` sync + HTML overlay choreography |
| `lenis` | `1.3.32` | — | Primary smooth-scroll controller (single wheel owner) |
| `@designcodeio/threeui` | `1.2.0` | Isolated `three165` inside `BookshelfScene` | Deferred reference/optional integration (see §9) |
| `@supabase/supabase-js` | `2.121.0` | — | Reserved for future dynamic books/proposals (untouched) |

> **Context7 Findings Applied:**
> - `@react-three/fiber@9` does **not** attach `webglcontextlost` automatically — we register `webglcontextlost` / `webglcontextrestored` directly on `state.gl.domElement` inside `onCreated` with cleanup on unmount.
> - `<Canvas frameloop={visible ? "always" : "never"} />` pauses rendering completely in background tabs (`document.hidden`).
> - `<Environment resolution={256} frames={1}>` with `<Lightformer>` panels delivers realistic warm HDR reflections on walnut, brass, and linen cloth with **zero external `.hdr` downloads**.

---

## 2. Complete 8-Zone World Architecture

All zones sit along one continuous architectural **Z-axis nave** (`z = +12` down to `z = -180`), connected physically by classical walnut arches, brass-inlaid ivory flooring, continuous cornice molding, and recessed shelf bays — **no hard cuts, no scene swaps, no disconnected canvases**.

| Zone | Name | Scroll Range (Full 8-Zone Plan) | Active Milestone Range (Zones 01–03) | Z Coordinates | World Landmark & HTML Experience |
|---|---|---|---|---|---|
| **01** | **Grand Library Entrance** | `0.00 – 0.14` | `0.00 – 0.34` | `z: +10 → -12` | Double-height classical walnut archway, floor-to-ceiling instanced shelves, warm pendant lanterns, dust motes. HTML: `PUBLISH KNOWLEDGE. INSPIRE INNOVATION.`, publishing house intro, primary CTAs. |
| **02** | **Research Gallery** | `0.14 – 0.30` | `0.34 – 0.68` | `z: -12 → -38` | Vaulted gallery bays hosting **7 academic discipline pedestals** (*Engineering, Computer Science, Sciences, Agriculture, Management, Humanities, Healthcare*) with floating subject volumes and interactive subject selector HUD. |
| **03** | **Floating Book Gallery** | `0.30 – 0.44` | `0.68 – 1.00` | `z: -38 → -60` | Semicircular rotunda apse where **5 selected illustrative hardcover volumes** emerge from rear arched shelves in a sweeping arc, lit by a bronze pendant ring. Clicking opens the accessible HTML book inspection panel. |
| **04** | **Editorial Hall** *(Planned)* | `0.44 – 0.56` | — | `z: -60 → -84` | Tall portrait colonnade for Founder, complete Management Team, and Editorial Team profiles (*awaits approved client PDF*). |
| **05** | **Publishing Corridor** *(Planned)* | `0.56 – 0.70` | — | `z: -84 → -112` | Illuminated 7-bay gallery colonnade showcasing the **seven publishing process stages** sequentially as camera glides forward. |
| **06** | **Manuscript Room** *(Planned)* | `0.70 – 0.82` | — | `z: -112 → -136` | Warm oak reading table alcove hosting *Publish With Us*, Book Proposal form, *Call for Chapters*, and *Author Resources* (accessible HTML forms over calm 3D backdrop; future Supabase wiring). |
| **07** | **Ethics Archive** *(Planned)* | `0.82 – 0.92` | — | `z: -136 → -156` | Vaulted archival folio alcove hosting Publication Ethics, Copyright, Originality, Peer Review, Complaints & Appeals, and FAQs (*awaits approved client PDF*). |
| **08** | **Grand Reading Lounge** *(Planned)* | `0.92 – 1.00` | — | `z: -156 → -180` | Intimate warm-lit lounge alcove with fireplace-amber glow, armchair silhouettes, Contact information, Publishing enquiries, Orders & support, and global footer. |

---

## 3. Continuous Camera Path Design (`CatmullRomCurve3`)

One smooth `THREE.CatmullRomCurve3` defines **camera position**, paired with a second synchronized `THREE.CatmullRomCurve3` defining the **look-at target**. No abrupt teleports or camera resets ever occur.

### Active Milestone Path (Zones 01–03, `t ∈ [0, 1]`)

| Control Point `t` | Zone | Camera Position `[x, y, z]` | Look-At Target `[x, y, z]` | Framing Intent |
|---|---|---|---|---|
| `0.00` | 01 Entrance | `[0, 3.1, 10.5]` | `[0, 2.5, -10]` | Hero symmetrical axial reveal through entrance arches |
| `0.20` | 01 → 02 Threshold | `[0.35, 2.85, -1.5]` | `[-0.2, 2.2, -19]` | Gentle glide past soaring walnut bays & brass pendants |
| `0.38` | 02 Research Gallery (Entry) | `[-0.65, 2.65, -13.5]` | `[0.4, 1.9, -28]` | Subtle lateral sway exposing left & right subject pedestals |
| `0.55` | 02 Research Gallery (Mid) | `[0.65, 2.6, -24.5]` | `[-0.35, 1.85, -39]` | Rhythmic sweep past Engineering → Healthcare alcoves |
| `0.72` | 02 → 03 Rotunda Approach | `[0.0, 2.85, -35.5]` | `[0, 2.2, -49]` | Re-centers majestically onto the semicircular book apse |
| `0.86` | 03 Floating Gallery | `[0.0, 2.55, -41.5]` | `[0, 2.0, -50.5]` | Optimal showcase arc framing all 5 floating hardcovers |
| `1.00` | 03 Finale | `[0.0, 2.35, -44.2]` | `[0, 2.05, -51.2]` | Intimate close-range gallery view for book inspection |

### Scroll & Frame Interpolation Contract

- **Single scroll source:** Native vertical scroll height (`520vh` for Zones 01–03) smoothed by the existing global **`Lenis`** instance in `SmoothScrollProvider`.
- **Synchronization:** `LibraryWorldController` attaches one `GSAP ScrollTrigger` (`start: "top top"`, `end: "bottom bottom"`, `scrub: true`) that writes `scrollState.targetProgress` (`0..1`) into a mutable plain ref object.
- **Zero per-frame React state:** `LibraryCamera` uses R3F `useFrame` with frame-rate-independent damping (`THREE.MathUtils.damp`) to interpolate `scrollState.currentProgress → targetProgress`, sample both `CatmullRomCurve3` splines, apply subtle mouse parallax (disabled under `prefers-reduced-motion`), and update `camera.position` + `camera.lookAt()`.
- **Discrete zone notifications:** Only fires `onZoneChange(zoneIndex)` when the active zone integer changes — at most **2–3 React updates** across the entire scroll journey.
- **No competing wheel handlers:** Zero `wheel` `preventDefault()` listeners anywhere in the 3D canvas or HUD overlays (only `data-lenis-prevent` inside scrollable detail drawers/modals).

---

## 4. Section-to-Zone Navigation Mapping

| Navbar Item | Target Zone | Current Milestone Status |
|---|---|---|
| Home | Zone 01 (`t = 0.00`) | **Live — smooth scroll** |
| About | Zone 01 / Zone 04 (`Editorial Hall`) | Planned (links to Entrance intro during M2) |
| Publications | Zone 03 (`t = 0.86`) | **Live — smooth scroll** |
| Subjects | Zone 02 (`t = 0.48`) | **Live — smooth scroll** |
| Our Team | Zone 04 (`Editorial Hall`) | Planned *(awaits client PDF)* |
| Publish With Us | Zone 06 (`Manuscript Room`) | Planned *(opens preview dialog)* |
| Call for Chapters | Zone 06 (`Manuscript Room`) | Planned *(awaits client PDF)* |
| Ethics | Zone 07 (`Ethics Archive`) | Planned *(awaits client PDF)* |
| Author Resources | Zone 06 (`Manuscript Room`) | Planned *(awaits client PDF)* |
| Contact | Zone 08 (`Grand Reading Lounge`) | Planned *(awaits client PDF)* |

---

## 5. Modular Component Structure

```text
src/components/library/
├── library-data.ts             # Shared zone defs, camera waypoints, 7 disciplines, 5 illustrative volumes, mutable scrollState
├── library-textures.ts         # Procedural CanvasTexture generators (walnut, inlaid stone, cover plates, page edges) + disposal
├── LibraryWorld.tsx            # Client orchestrator: lazy Canvas, WebGL check/fallback, HUD overlays, keyboard/modal state
├── LibraryCanvas.tsx           # ONE persistent R3F <Canvas>, tone mapping, fog, frameloop pause, context-loss listener
├── LibraryCamera.tsx           # CatmullRomCurve3 spline camera + lookAt + subtle pointer parallax inside useFrame
├── LibraryWorldController.tsx  # GSAP ScrollTrigger <-> Lenis -> scrollState.targetProgress bridge
├── LibraryArchitecture.tsx     # Connected classical walnut nave, arches, ribs, brass cornice, floor runner, rotunda apse
├── LibraryLighting.tsx         # Procedural <Environment>/<Lightformer> + scroll-reactive zone lighting in useFrame
├── LibraryShelves.tsx          # Floor-to-ceiling bays + InstancedMesh hardcover books (hundreds of books, ~2 draw calls)
├── FloatingBook.tsx            # Realistic multi-part 3D hardcover (boards, curved spine, raised bands, page block, cover art)
├── LibraryParticles.tsx        # Warm floating dust motes (scaled for mobile, paused on reduced motion)
├── LibraryZoneManager.tsx      # Zone 02 (7 discipline pedestals) + Zone 03 (5 floating rotunda books)
├── LibraryNavigation.tsx       # Fixed editorial navbar + responsive mobile menu drawer
├── ScrollProgress.tsx          # Fixed antique-gold scroll progress rail + zone jump markers
└── LibraryWorld.module.css     # Scoped CSS Module (zero global selectors)
```

- **3D / HTML separation:** All WebGL geometry, textures, lighting, and per-frame math stay strictly inside R3F components. All typography, buttons, forms, book detail panels, and navigation live in semantic, accessible HTML layered cleanly above the canvas with `pointer-events: none` passthrough except on interactive controls.

---

## 6. Performance Strategy

| Strategy | Implementation |
|---|---|
| **Single WebGL context** | Exactly ONE `<Canvas>` for the entire public experience. |
| **Instanced bookshelves** | `THREE.InstancedMesh` renders ~650+ decorative shelf volumes in **2 draw calls** (book body + gold spine band) with deterministic per-instance height/depth/color variation. |
| **Procedural local textures** | Walnut wood, stone floor, gilded covers, and page striations generated once onto offscreen `<canvas>` via `useMemo` and cleanly `.dispose()`d on unmount — **0 external network downloads**. |
| **Zero per-frame `setState`** | All scroll & pointer interpolation runs on mutable refs inside `useFrame`. |
| **Background tab pausing** | `document.visibilitychange` switches `<Canvas frameloop={visible ? "always" : "never"} />`. |
| **Lazy client loading** | `LibraryCanvas` loaded via `next/dynamic(..., { ssr: false })` inside `LibraryWorld` with an elegant warm-obsidian loading shell. |
| **Shadow & light budget** | Procedural HDRI `<Environment resolution={256} frames={1}>` replaces expensive multi-light shadow rigs; only **1 key directional shadow caster** (disabled on mobile). |
| **DPR clamping** | Desktop `[1, 2]`, mobile `[1, 1.35]`. |
| **Graceful WebGL loss** | `webglcontextlost` listener prevents crashes and offers a clean static fallback + retry. |

---

## 7. Mobile Strategy (`< 768px`)

- Wider portrait `fov` (`58°` vs `44°` desktop) so walnut arches, pedestals, and floating books frame cleanly vertically.
- Lower DPR cap (`[1, 1.35]`), real-time shadows disabled, reduced particle count (`55` vs `170`).
- Streamlined shelf instance density keeping high frame rates on mobile GPUs.
- Responsive HTML overlays stack cleanly with zero horizontal overflow and comfortable `44px+` tap targets.
- Non-WebGL / software-fallback detection displays an elegant warm-ivory/obsidian editorial catalog view listing the 7 disciplines and 5 illustrative volumes.

---

## 8. Accessibility

- **Reduced motion (`prefers-reduced-motion: reduce`):** Disables Lenis smooth wheel hijacking (via existing `SmoothScrollProvider`), disables floating bob & dust particle motion, disables pointer parallax, and snaps camera cleanly along the scroll path.
- **Keyboard navigation:** All navbar links, zone progress buttons, subject selectors, book inspection triggers, modal/panel close buttons (`Escape`), and mobile menu are fully keyboard reachable with crisp antique-gold `:focus-visible` outlines.
- **Semantic HTML & ARIA:** All 3D interactive subjects and floating books have mirrored accessible HTML controls and `aria-label`s; overlays use `role="dialog"` / `aria-live="polite"`.
- **Forms:** Future Manuscript Room (Zone 06) forms remain pure semantic HTML above the canvas.

---

## 9. Existing ThreeUI & Earlier Milestone Integration Points

- **`@designcodeio/threeui@1.2.0` `BookshelfScene`:** Still isolated on `three165` (`0.165.0`) and **not** mounted inside the R3F `three@0.188.0` `<Canvas>` (to avoid mixing two Three.js versions in one WebGL context). It can remain an optional dedicated sub-route (`/shelf-preview`) if ever wanted as an isolated inspection room.
- **`Ashen Press`:** Remains **strictly excluded** (no code, no `FromSoftware` / Higgsfield artwork).
- **`Bestsellers Book Showcase` (`CinematicBookHero.tsx`) & `EditorialHeading.tsx`:** Preserved untouched in the repository; `docs/reference/Bestsellers Book Showcase.docx` and `bestsellers-book-showcase.original.html` remain intact.
- **Future `Supabase` integration:** `library-data.ts` uses clean TypeScript interfaces (`LibrarySubject`, `LibraryVolume`) mirroring `lib/catalog/types.ts` so Zones 03–08 swap effortlessly to Supabase queries once authorized and the client PDF is provided.
