# THE INFINITE LIBRARY — Asset Inventory

> **Project:** BOOK AUTHOR / THE INFINITE LIBRARY
> **Root Path:** `public/assets/library/`
> **Total On-Disk Footprint:** **`26.38 MB`** (`27,665,985` bytes) — **100% local, zero external runtime requests**
> **License:** **CC0 1.0 Universal (Public Domain)** across every downloaded model, PBR texture set, and HDRI via Poly Haven.
> **Verified:** 2026-12-30

---

## 1. Local glTF 2.0 3D Models (`public/assets/library/models/`)

Loaded **once** and cached across all 10 interconnected zones by [`useSharedLibraryModels.ts`](file:///c:/Users/satya/Projects/book-author/src/components/infinite/useSharedLibraryModels.ts) (`useGLTF` + `cloneAndGroundModel`).

| Model ID | Source & License | Format | Size (Bytes) | Size (MB) | Zones Reused In |
|---|---|---|---:|---:|---|
| `large_castle_door` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 3×1K JPG | `3,271,006` | `3.12` | Zone 01 (single assembly with separate hinged `left` & `right` leaves) |
| `book_encyclopedia_set_01` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 6×1K JPG | `3,261,046` | `3.11` | Zones 01, 06, 07 |
| `vintage_grandfather_clock_01` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 3×1K JPG | `2,362,182` | `2.25` | Zones 01, 07 |
| `vintage_oil_lamp` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 7×1K JPG | `2,070,002` | `1.97` | Zones 01, 05, 06, 07, 10 |
| `Chandelier_01` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 3×1K JPG | `1,306,295` | `1.25` | Zones 01, 02, 04, 05, 07, 10 |
| `GothicCabinet_01` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 3×1K JPG | `1,015,446` | `0.97` | Zones 01, 08, 10 |
| `marble_bust_01` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 3×1K JPG | `898,283` | `0.86` | Zones 01, 02, 05, 08 |
| `ArmChair_01` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 3×1K JPG | `769,144` | `0.73` | Zones 01, 02, 05, 08, 10 |
| `ClassicConsole_01` | Poly Haven · CC0 1.0 | `.gltf` + `.bin` + 3×1K JPG | `740,693` | `0.71` | Zones 01, 05, 07 |

---

## 2. Local 1K PBR Texture Sets (`public/assets/library/textures/`)

Loaded **once** via [`useInfiniteMaterials.ts`](file:///c:/Users/satya/Projects/book-author/src/components/infinite/useInfiniteMaterials.ts) and shared across all 10 zones (with explicit `.dispose()` cleanup on unmount). Every set includes `albedo.jpg` (`SRGBColorSpace`), `normal.jpg`, `roughness.jpg`, and `ao.jpg` (`NoColorSpace`).

| Texture Set ID | Source & License | Size (Bytes) | Size (MB) | Surface Usage |
|---|---|---:|---:|---|
| `marble_tiles` | Poly Haven · CC0 1.0 | `2,868,138` | `2.74` | Veined clearcoat marble flooring across Zones 01–10 |
| `dark_paneled_wood` | Poly Haven · CC0 1.0 | `2,793,597` | `2.66` | Velvety dark walnut paneling & coffered ceilings |
| `large_sandstone_blocks_01` | Poly Haven · CC0 1.0 | `2,351,944` | `2.24` | Exterior portico, facade, steps, staircases & Zone 09 archive walls |
| `american_walnut_veneer` | Poly Haven · CC0 1.0 | `2,333,727` | `2.23` | Fluted columns, arch trims, window casings, shelving & reading tables |

---

## 3. Local HDRI (`public/assets/library/hdri/`)

| File | Source & License | Size (Bytes) | Size (MB) | Usage |
|---|---|---:|---:|---|
| `reading_room_1k.hdr` | Poly Haven · CC0 1.0 | `1,624,482` | `1.55` | Interior IBL reflections via Drei `<Environment files="/assets/library/hdri/reading_room_1k.hdr" />` |

---

## 4. Custom & Procedural Assets (Generated Locally, Zero External URLs)

- **Classical Fluted Pillars (`FlutedPillar.tsx`):** `LatheGeometry` base/capital + vertex-fluted `CylinderGeometry` shaft + horizontal brass necking torus collar (`rotation={[Math.PI / 2, 0, 0]}`).
- **Arch-Cut Portal Walls (`ArchPortalWall.tsx`):** `THREE.Shape` + semicircular hole via `ExtrudeGeometry` connecting every adjacent zone cleanly with real sightlines.
- **Arched Sunlit Windows & God Rays (`ArchedWindow.tsx`):** Warm daylight sky gradient `CanvasTexture`, reflective glazing (no transmission artifacts), mullions, custom additive GLSL volumetric shafts, and soft floor sun pools.
- **Instanced Bookshelves (`InstancedShelfStack.tsx`):** Hundreds of clothbound academic volumes + antique-gold spine bands rendered in **2 draw calls per stack group** (`THREE.InstancedMesh`).
- **Hero Emerging Hardcovers (`HeroEmergingBooks.tsx` & `FloatingBookGalleryZone.tsx`):** `RoundedBoxGeometry` boards/spine, striated ivory pages, gilded top edge, flush raised spine bands, bespoke 2:3 clothbound `CanvasTexture` covers labeled **Illustrative Preview**.
- **Excluded / Preserved:**
  - `docs/reference/Bestsellers Book Showcase.docx` — preserved untouched (`1,143,632` bytes).
  - *Ashen Press* & *Character Wave* — strictly excluded.
  - No client PDF present in `docs/reference/` as of 2026-12-30.
