"use client";

import { useMemo } from "react";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { ArchPortalWall } from "../ArchPortalWall";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

/**
 * Zone 08 — The Chapter Gallery (z: -174.0 .. -190.0, y = 6.5m)
 * Dedicated edited-volume chamber hosting Call for Book Chapters status
 * ("No open calls at present." until approved records are supplied).
 */
export function ChapterGalleryZone({
  materials,
}: {
  materials: InfiniteMaterialLibrary;
}) {
  const models = useSharedLibraryModels();
  const props = useMemo(
    () => ({
      cabL: cloneAndGroundModel(models.cabinet, { targetHeight: 4.35, castShadow: false }),
      cabR: cloneAndGroundModel(models.cabinet, { targetHeight: 4.35, castShadow: false }),
      bust: cloneAndGroundModel(models.bust, { targetHeight: 0.65, castShadow: false }),
      chairL: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chairR: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
    }),
    [models],
  );

  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    return [
      { position: [-5.85, 6.5, -182.0], rotationY: Math.PI / 2, width: 3.8, height: 5.0, rows: 8 },
      { position: [5.85, 6.5, -182.0], rotationY: -Math.PI / 2, width: 3.8, height: 5.0, rows: 8 },
    ];
  }, []);

  return (
    <group name="zone-08-chapter-gallery">
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 6.5, -182.0]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[12.8, 16.6]} />
      </mesh>
      <mesh position={[0, 6.32, -182.0]} material={materials.walnutDeepMat}>
        <boxGeometry args={[13.0, 0.34, 16.6]} />
      </mesh>

      <mesh position={[-6.35, 9.85, -182.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 6.9, 16.6]} />
      </mesh>
      <mesh position={[6.35, 9.85, -182.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 6.9, 16.6]} />
      </mesh>
      <mesh position={[0, 13.2, -182.0]} material={materials.ceilingMat}>
        <boxGeometry args={[13.0, 0.36, 16.6]} />
      </mesh>

      <FlutedPillar position={[-4.2, 6.5, -182.0]} height={6.65} radius={0.23} material={materials.walnutMat} accentMaterial={materials.brassMat} />
      <FlutedPillar position={[4.2, 6.5, -182.0]} height={6.65} radius={0.23} material={materials.walnutMat} accentMaterial={materials.brassMat} />

      <primitive object={props.cabL} position={[-5.25, 6.5, -177.2]} rotation={[0, Math.PI / 2, 0]} />
      <primitive object={props.cabR} position={[5.25, 6.5, -177.2]} rotation={[0, -Math.PI / 2, 0]} />
      <primitive object={props.chairL} position={[-2.6, 6.5, -182.8]} rotation={[0, 0.7, 0]} />
      <primitive object={props.chairR} position={[2.6, 6.5, -182.8]} rotation={[0, -0.7, 0]} />
      <mesh position={[0, 7.04, -182.0]} material={materials.stoneMat}>
        <boxGeometry args={[0.92, 1.08, 0.92]} />
      </mesh>
      <primitive object={props.bust} position={[0, 7.58, -182.0]} />

      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={8104}
      />

      {/* Archway opening down gentle marble stair into Zone 09 (Ethics Archive) */}
      <ArchPortalWall
        position={[0, 6.5, -190.0]}
        width={13.0}
        height={6.9}
        depth={0.62}
        archWidth={5.2}
        archSpringY={3.1}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />

      <pointLight position={[0, 11.2, -182.0]} intensity={32} distance={20} decay={1.6} color="#f6d8a6" />
    </group>
  );
}
