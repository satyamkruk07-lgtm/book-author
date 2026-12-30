"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import {
  createBookCoverTexture,
  createPageEdgeTexture,
} from "@/src/components/library/library-textures";
import {
  GALLERY_PREVIEW_VOLUMES,
  type GalleryPreviewVolume,
} from "@/src/lib/infinite-library/content";
import { ArchPortalWall } from "../ArchPortalWall";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

function GalleryHardcoverBook({
  vol,
  index,
  selected,
  spinAngle,
  progressRef,
  onSelect,
  reducedMotion,
}: {
  vol: GalleryPreviewVolume;
  index: number;
  selected: boolean;
  spinAngle: number;
  progressRef: React.RefObject<number>;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const W = 0.62;
  const H = 0.92;
  const D = 0.13;

  const res = useMemo(() => {
    const coverTex = createBookCoverTexture(vol.cover);
    const pageTex = createPageEdgeTexture();
    const boardGeo = new RoundedBoxGeometry(W, H, 0.018, 3, 0.006);
    const spineGeo = new RoundedBoxGeometry(0.03, H + 0.002, D + 0.014, 3, 0.011);
    const pageGeo = new THREE.BoxGeometry(W - 0.036, H - 0.038, D - 0.02);

    const coverMat = new THREE.MeshStandardMaterial({
      map: coverTex,
      roughness: 0.54,
      metalness: 0.14,
      envMapIntensity: 0.72,
    });
    const clothMat = new THREE.MeshStandardMaterial({
      color: vol.cover.cloth,
      roughness: 0.68,
      metalness: 0.08,
    });
    const pageMat = new THREE.MeshStandardMaterial({
      map: pageTex,
      color: "#f0e4cd",
      roughness: 0.84,
      metalness: 0.02,
    });
    const giltMat = new THREE.MeshStandardMaterial({
      color: "#d4ba89",
      roughness: 0.26,
      metalness: 0.9,
    });

    return { coverTex, pageTex, boardGeo, spineGeo, pageGeo, coverMat, clothMat, pageMat, giltMat };
  }, [vol.cover]);

  useEffect(() => {
    return () => {
      res.coverTex.dispose();
      res.pageTex.dispose();
      res.boardGeo.dispose();
      res.spineGeo.dispose();
      res.pageGeo.dispose();
      res.coverMat.dispose();
      res.clothMat.dispose();
      res.pageMat.dispose();
      res.giltMat.dispose();
    };
  }, [res]);

  useFrame((state, rawDelta) => {
    const g = ref.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 0.05);
    const p = progressRef.current ?? 0;

    // Smoothly emerge from rotunda shelves as visitor enters Zone 04 (0.31 -> 0.41)
    const rawE = THREE.MathUtils.clamp((p - 0.31) / 0.09, 0, 1);
    const emerge = rawE * rawE * (3 - 2 * rawE);

    const t = state.clock.elapsedTime;
    const bob = reducedMotion ? 0 : Math.sin(t * 0.9 + index * 1.15) * 0.07 * emerge;
    const sway = reducedMotion ? 0 : Math.sin(t * 0.5 + index * 0.9) * 0.07 * emerge;

    const tx = THREE.MathUtils.lerp(vol.shelfPos[0], vol.floatPos[0], emerge);
    const ty = THREE.MathUtils.lerp(vol.shelfPos[1], vol.floatPos[1], emerge) + bob + (selected ? 0.22 : 0);
    const tz = THREE.MathUtils.lerp(vol.shelfPos[2], vol.floatPos[2], emerge) + (selected ? 0.6 : 0);
    const targetRotY = selected ? vol.rotY + spinAngle : THREE.MathUtils.lerp(vol.rotY * 1.9, vol.rotY, emerge) + sway;

    if (reducedMotion) {
      g.position.set(tx, ty, tz);
      g.rotation.set(-0.04, targetRotY, 0);
    } else {
      g.position.x = THREE.MathUtils.damp(g.position.x, tx, 4.5, delta);
      g.position.y = THREE.MathUtils.damp(g.position.y, ty, 4.5, delta);
      g.position.z = THREE.MathUtils.damp(g.position.z, tz, 4.5, delta);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetRotY, 5.2, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, selected ? -0.02 : -0.05 * emerge, 4.5, delta);
    }
  });

  return (
    <group
      ref={ref}
      position={[vol.shelfPos[0], vol.shelfPos[1], vol.shelfPos[2]]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(vol.id);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <mesh position={[0, 0, D / 2]} geometry={res.boardGeo} material={res.clothMat} castShadow receiveShadow />
      <mesh position={[0.004, 0, D / 2 + 0.01]} material={res.coverMat}>
        <planeGeometry args={[W - 0.018, H - 0.018]} />
      </mesh>
      <mesh position={[0, 0, -D / 2]} geometry={res.boardGeo} material={res.clothMat} castShadow receiveShadow />
      <mesh position={[0.01, 0, 0]} geometry={res.pageGeo} material={res.pageMat} />
      <mesh position={[0.01, (H - 0.038) / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} material={res.giltMat}>
        <planeGeometry args={[W - 0.04, D - 0.022]} />
      </mesh>
      <mesh position={[-W / 2 + 0.008, 0, 0]} geometry={res.spineGeo} material={res.clothMat} castShadow />
      {[-0.29, -0.1, 0.1, 0.29].map((by) => (
        <mesh key={by} position={[-W / 2 + 0.004, by, 0]} material={res.giltMat}>
          <boxGeometry args={[0.034, 0.016, D + 0.016]} />
        </mesh>
      ))}
    </group>
  );
}

/**
 * Zone 04 — The Floating Book Gallery (z: -68.0 .. -90.0)
 * Circular/grand exhibition rotunda with stepped marble dais, oculus skylight,
 * suspended antique-brass ring chandelier, rear shelving, 5 interactive hero books,
 * and the sweeping central marble staircase rising upward to Zone 05 (y = 6.5m).
 */
export function FloatingBookGalleryZone({
  materials,
  progressRef,
  selectedVolumeId,
  volumeSpinAngle,
  onSelectVolume,
  reducedMotion,
}: {
  materials: InfiniteMaterialLibrary;
  progressRef: React.RefObject<number>;
  selectedVolumeId: string | null;
  volumeSpinAngle: number;
  onSelectVolume: (id: string) => void;
  reducedMotion: boolean;
}) {
  const models = useSharedLibraryModels();
  const ch = useMemo(
    () => cloneAndGroundModel(models.chandelier, { targetHeight: 2.3, hangFromTop: true, castShadow: false }),
    [models.chandelier],
  );

  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    const units: InstancedShelfUnit[] = [];
    [-73.5, -78.5, -83.5].forEach((sz) => {
      units.push({ position: [-8.3, 0, sz], rotationY: Math.PI / 2, width: 3.6, height: 5.5, rows: 9 });
      units.push({ position: [8.3, 0, sz], rotationY: -Math.PI / 2, width: 3.6, height: 5.5, rows: 9 });
    });
    return units;
  }, []);

  return (
    <group name="zone-04-floating-book-gallery">
      {/* Wide veined marble rotunda floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -79.0]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[17.8, 22.8]} />
      </mesh>
      {/* Stepped circular central display dais */}
      <mesh position={[0, 0.14, -81.0]} material={materials.marbleDarkMat} receiveShadow castShadow>
        <cylinderGeometry args={[5.4, 5.7, 0.28, 40]} />
      </mesh>
      <mesh position={[0, 0.29, -81.0]} material={materials.brassMat}>
        <cylinderGeometry args={[5.42, 5.42, 0.025, 40, 1, true]} />
      </mesh>

      {/* Tall dark walnut walls (13.6m high to merge seamlessly with Editorial Floor) */}
      <mesh position={[-8.8, 6.8, -79.0]} receiveShadow material={materials.panelWallLongMat}>
        <boxGeometry args={[0.45, 13.6, 22.8]} />
      </mesh>
      <mesh position={[8.8, 6.8, -79.0]} receiveShadow material={materials.panelWallLongMat}>
        <boxGeometry args={[0.45, 13.6, 22.8]} />
      </mesh>
      <mesh position={[0, 13.5, -79.0]} material={materials.ceilingMat}>
        <boxGeometry args={[18.0, 0.36, 22.8]} />
      </mesh>
      {/* Glowing circular skylight oculus */}
      <mesh position={[0, 13.28, -81.0]} rotation={[Math.PI / 2, 0, 0]} material={materials.skylightGlassMat}>
        <circleGeometry args={[3.9, 40]} />
      </mesh>

      {/* Suspended antique brass gallery ring & chandelier */}
      <mesh position={[0, 6.2, -81.0]} rotation={[Math.PI / 2, 0, 0]} material={materials.brassMat}>
        <torusGeometry args={[3.8, 0.09, 14, 48]} />
      </mesh>
      <primitive object={ch} position={[0, 13.2, -81.0]} />

      {/* Fluted classical perimeter pillars */}
      {[-73.5, -80.0, -86.5].map((cz) => (
        <group key={cz}>
          <FlutedPillar position={[-6.5, 0, cz]} height={13.35} radius={0.34} material={materials.walnutMat} accentMaterial={materials.brassMat} />
          <FlutedPillar position={[6.5, 0, cz]} height={13.35} radius={0.34} material={materials.walnutMat} accentMaterial={materials.brassMat} />
        </group>
      ))}

      {/* Instanced exhibition book stacks */}
      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={4099}
      />

      {/* Five interactive emerging hero hardcover volumes */}
      {GALLERY_PREVIEW_VOLUMES.map((vol, i) => (
        <GalleryHardcoverBook
          key={vol.id}
          vol={vol}
          index={i}
          selected={selectedVolumeId === vol.id}
          spinAngle={volumeSpinAngle}
          progressRef={progressRef}
          onSelect={onSelectVolume}
          reducedMotion={reducedMotion}
        />
      ))}

      {/* Sweeping grand central marble staircase ascending to Zone 05 (y = 6.5m Editorial Floor) */}
      <group name="grand-editorial-staircase">
        {Array.from({ length: 16 }).map((_, s) => {
          const y = 0.2 + s * 0.41;
          const z = -83.8 - s * 0.44;
          return (
            <mesh key={s} position={[0, y, z]} material={materials.stoneMat} receiveShadow>
              <boxGeometry args={[5.2, 0.42, 0.5]} />
            </mesh>
          );
        })}
        {/* Brass stair side rails */}
        <mesh position={[-2.62, 3.65, -87.1]} rotation={[0.74, 0, 0]} material={materials.brassMat}>
          <boxGeometry args={[0.09, 0.09, 9.6]} />
        </mesh>
        <mesh position={[2.62, 3.65, -87.1]} rotation={[0.74, 0, 0]} material={materials.brassMat}>
          <boxGeometry args={[0.09, 0.09, 9.6]} />
        </mesh>
      </group>

      {/* Upper wall & open archway at z = -90.0 framing the upper Editorial Floor */}
      <ArchPortalWall
        position={[0, 6.5, -90.2]}
        width={18.2}
        height={7.1}
        depth={0.62}
        archWidth={6.0}
        archSpringY={3.3}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />
      <mesh position={[0, 3.25, -90.2]} material={materials.panelWallMat}>
        <boxGeometry args={[18.2, 6.5, 0.62]} />
      </mesh>

      {/* Exhibition pools lighting the floating books */}
      <pointLight position={[0, 5.8, -81.0]} intensity={52} distance={24} decay={1.6} color="#ffe0a8" />
      <pointLight position={[-3.2, 3.8, -79.2]} intensity={16} distance={12} decay={1.7} color="#f5d59c" />
      <pointLight position={[3.2, 3.8, -79.2]} intensity={16} distance={12} decay={1.7} color="#f5d59c" />
    </group>
  );
}
