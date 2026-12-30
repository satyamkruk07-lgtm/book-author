# THE INFINITE LIBRARY — Performance & Optimization Report

> **Project:** BOOK AUTHOR / THE INFINITE LIBRARY
> **Date:** 2026-12-30

---

## 1. Core Architectural Optimizations Implemented

| Technique | Implementation | Impact |
|---|---|---|
| **Single WebGL Context** | Exactly ONE persistent R3F `<Canvas>` across all 10 zones (`InfiniteLibraryWorld.tsx`) | Eliminates multi-context memory bloat and reset flashes |
| **Visibility Windowing** | `showZone(zoneIdx, 2)` keeps only the active zone ± 2 neighbors visible in Three.js | Maintains continuous distant archway sightlines while culling far rooms |
| **GPU Instancing (`InstancedMesh`)** | `InstancedShelfStack.tsx` renders hundreds of clothbound volumes + gilt bands in **2 draw calls per stack group** | Keeps floor-to-ceiling multi-tier book walls smooth |
| **Shared PBR & glTF Cache** | `useInfiniteMaterials.ts` loads 4 Poly Haven 1K PBR sets **once**; `useSharedLibraryModels.ts` caches all 9 glTFs via `useGLTF` | Zero duplicate network downloads or texture uploads |
| **Zero Per-Frame React State** | Scroll progress, damping, pointer parallax, door swing, book bob, and camera splines run purely on refs inside `useFrame` | React only updates on discrete zone/chamber/modal changes |
| **Single Shadow Caster** | 1 angled afternoon `directionalLight` (`2048×2048` desktop, disabled on mobile) | Realistic grounding shadows without expensive multi-light shadow rigs |
| **Background Tab Pausing** | `document.visibilitychange` toggles `<Canvas frameloop={isPageVisible ? "always" : "never"} />` | Zero idle GPU/CPU drain when tab is hidden |
| **Mobile Downscaling** | `< 768px`: DPR clamped `[1, 1.35]`, shadows off, antialias off, particle count `28` (vs `90`), wider `56°` portrait FOV | Responsive performance on mobile GPUs |
| **Error & Context-Loss Resilience** | React `SceneErrorBoundary` + `webglcontextlost`/`restored` + full readable `NonWebGLFallback` | Graceful degradation on constrained hardware |
| **Explicit Resource Disposal** | `.dispose()` cleanup in `useEffect` for every custom texture, material, and geometry | Prevents WebGL memory leaks on unmount |

---

## 2. Asset Footprint & Runtime Transfer

- **Local assets on disk:** **`26.38 MB`** (`27,665,985` bytes across 9 glTF models, 4 × 1K PBR sets, 1 × 1K HDRI).
- **Verified production reload:** `84` requests, **100% `200`/`304` from localhost**, **`0` external third-party URLs**, **`0` 404s**.

---

## 3. Honest Limitations & Future Production Recommendations

1. **Uncompressed `.gltf + .jpg` assets (`26.38 MB`):** Fast on localhost/broadband, but before public launch consider converting to **Draco/Meshopt `.glb` + KTX2/Basis textures** (target ~`6–9 MB`).
2. **1K textures vs. 2K/4K hero close-ups:** Close inspection of floor slabs and sandstone wall soffits shows moderate tiling softness at 1K; selectively upgrading `marble_tiles` and `large_sandstone_blocks_01` to 2K KTX2 would sharpen macro detail.
3. **Real-time GI & reflections:** Lighting relies on local `reading_room_1k.hdr` IBL + carefully placed practical lights + custom GLSL god rays — crisp and performant in browser WebGL, though not path-traced architectural GI.
4. **Upstream R3F warning:** Console emits one harmless warning (`THREE.Clock: This module has been deprecated. Please use THREE.Timer instead.`) originating inside `@react-three/fiber@9.8.2` when paired with `three@0.188.0`.
5. **Progressive network streaming:** Currently all 9 glTFs are preloaded together (`useGLTF.preload`); for slower connections, splitting Zones 05–10 models into deferred lazy preloads would shorten Time-to-First-Frame further.
