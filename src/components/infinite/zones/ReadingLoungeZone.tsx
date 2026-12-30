"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { ArchedWindow } from "@/src/components/entrance/ArchedWindow";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { createPageEdgeTexture } from "@/src/components/library/library-textures";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

/**
 * Zone 10 — The Grand Reading Lounge (z: -206.0 .. -230.0, y = 0.0m)
 * Monumental sunlit finale chamber:
 * - Three soaring arched windows pouring afternoon light & god rays across marble
 * - Grand central walnut reading table with an open illuminated book installation
 * - Paired reading armchairs, chandeliers, towering rear bookcases, oil lamps
 */
export function ReadingLoungeZone({
  materials,
  reducedMotion,
}: {
  materials: InfiniteMaterialLibrary;
  reducedMotion: boolean;
}) {
  const models = useSharedLibraryModels();
  const props = useMemo(
    () => ({
      ch: cloneAndGroundModel(models.chandelier, { targetHeight: 2.35, hangFromTop: true, castShadow: false }),
      chair1: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chair2: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chair3: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chair4: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      lampL: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.62, castShadow: false }),
      lampR: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.62, castShadow: false }),
      cabL: cloneAndGroundModel(models.cabinet, { targetHeight: 4.35, castShadow: false }),
      cabR: cloneAndGroundModel(models.cabinet, { targetHeight: 4.35, castShadow: false }),
    }),
    [models],
  );

  const openBook = useMemo(() => {
    const pageTex = createPageEdgeTexture();
    const pageMat = new THREE.MeshStandardMaterial({
      map: pageTex,
      color: "#f7eedb",
      roughness: 0.78,
      metalness: 0.02,
      emissive: "#ffe4b5",
      emissiveIntensity: 0.14,
    });
    const coverMat = new THREE.MeshStandardMaterial({
      color: "#4c261d",
      roughness: 0.62,
      metalness: 0.12,
    });
    return { pageTex, pageMat, coverMat };
  }, []);

  useEffect(() => {
    return () => {
      openBook.pageTex.dispose();
      openBook.pageMat.dispose();
      openBook.coverMat.dispose();
    };
  }, [openBook]);

  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    return [
      { position: [-8.35, 0, -214.0], rotationY: Math.PI / 2, width: 3.8, height: 5.8, rows: 9 },
      { position: [8.35, 0, -214.0], rotationY: -Math.PI / 2, width: 3.8, height: 5.8, rows: 9 },
      { position: [-8.35, 0, -222.0], rotationY: Math.PI / 2, width: 3.8, height: 5.8, rows: 9 },
      { position: [8.35, 0, -222.0], rotationY: -Math.PI / 2, width: 3.8, height: 5.8, rows: 9 },
    ];
  }, []);

  return (
    <group name="zone-10-grand-reading-lounge">
      {/* Grand veined marble floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -218.0]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[18.0, 24.4]} />
      </mesh>
      <mesh position={[-3.4, 0.01, -218.0]} material={materials.brassMat}>
        <boxGeometry args={[0.07, 0.014, 21.0]} />
      </mesh>
      <mesh position={[3.4, 0.01, -218.0]} material={materials.brassMat}>
        <boxGeometry args={[0.07, 0.014, 21.0]} />
      </mesh>

      {/* Enclosing walnut walls & coffered ceiling */}
      <mesh position={[-8.9, 6.6, -218.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.45, 13.4, 24.4]} />
      </mesh>
      <mesh position={[8.9, 6.6, -218.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.45, 13.4, 24.4]} />
      </mesh>
      <mesh position={[0, 6.6, -229.8]} material={materials.panelWallMat}>
        <boxGeometry args={[18.2, 13.4, 0.5]} />
      </mesh>
      <mesh position={[0, 13.2, -218.0]} material={materials.ceilingMat}>
        <boxGeometry args={[18.2, 0.38, 24.4]} />
      </mesh>

      {/* Three monumental sunlit rear arched windows pouring golden light */}
      {[-4.6, 0, 4.6].map((wx, i) => (
        <ArchedWindow
          key={wx}
          position={[wx, 1.35, -229.5]}
          rotationY={0}
          width={i === 1 ? 3.5 : 2.7}
          height={i === 1 ? 8.2 : 7.0}
          frameMaterial={materials.walnutMat}
          reducedMotion={reducedMotion}
          showRays
          rayIntensity={i === 1 ? 0.25 : 0.16}
          rayLength={10.5}
          rayTiltX={-Math.PI * 0.37}
          showFloorPool={i === 1}
        />
      ))}

      {/* Grand fluted perimeter colonnade */}
      {[-213.5, -222.5].map((cz) => (
        <group key={cz}>
          <FlutedPillar position={[-6.2, 0, cz]} height={12.8} radius={0.34} material={materials.walnutMat} accentMaterial={materials.brassMat} />
          <FlutedPillar position={[6.2, 0, cz]} height={12.8} radius={0.34} material={materials.walnutMat} accentMaterial={materials.brassMat} />
        </group>
      ))}

      {/* Central carved walnut grand reading table + illuminated open book installation */}
      <group position={[0, 0, -221.5]}>
        <mesh position={[0, 0.86, 0]} material={materials.walnutMat} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.14, 1.9]} />
        </mesh>
        <mesh position={[0, 0.935, 0]} material={materials.brassMat}>
          <boxGeometry args={[4.48, 0.025, 1.98]} />
        </mesh>
        <mesh position={[-1.65, 0.42, 0]} material={materials.walnutDeepMat} castShadow>
          <boxGeometry args={[0.38, 0.82, 1.45]} />
        </mesh>
        <mesh position={[1.65, 0.42, 0]} material={materials.walnutDeepMat} castShadow>
          <boxGeometry args={[0.38, 0.82, 1.45]} />
        </mesh>
        {/* Reading stand & open illuminated hardcover */}
        <mesh position={[0, 1.12, 0]} rotation={[0.34, 0, 0]} material={openBook.coverMat}>
          <boxGeometry args={[1.38, 0.05, 0.94]} />
        </mesh>
        <mesh position={[-0.31, 1.18, 0]} rotation={[0.34, 0, -0.09]} material={openBook.pageMat}>
          <boxGeometry args={[0.62, 0.07, 0.86]} />
        </mesh>
        <mesh position={[0.31, 1.18, 0]} rotation={[0.34, 0, 0.09]} material={openBook.pageMat}>
          <boxGeometry args={[0.62, 0.07, 0.86]} />
        </mesh>
        <primitive object={props.lampL} position={[-1.75, 0.94, 0]} />
        <primitive object={props.lampR} position={[1.75, 0.94, 0]} />
      </group>

      <primitive object={props.ch} position={[0, 13.0, -219.5]} />
      <primitive object={props.chair1} position={[-2.95, 0, -218.2]} rotation={[0, 0.72, 0]} />
      <primitive object={props.chair2} position={[2.95, 0, -218.2]} rotation={[0, -0.72, 0]} />
      <primitive object={props.chair3} position={[-2.95, 0, -224.2]} rotation={[0, 2.35, 0]} />
      <primitive object={props.chair4} position={[2.95, 0, -224.2]} rotation={[0, -2.35, 0]} />
      <primitive object={props.cabL} position={[-7.6, 0, -228.5]} rotation={[0, 0.45, 0]} />
      <primitive object={props.cabR} position={[7.6, 0, -228.5]} rotation={[0, -0.45, 0]} />

      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={10102}
      />

      {/* Warm finale illumination */}
      <pointLight position={[0, 8.8, -219.5]} intensity={62} distance={32} decay={1.55} color="#ffe3b2" />
      <pointLight position={[0, 2.4, -221.2]} intensity={14} distance={10} decay={1.8} color="#ffd089" />
    </group>
  );
}
