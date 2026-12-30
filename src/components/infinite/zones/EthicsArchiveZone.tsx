"use client";

import { useMemo } from "react";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { ArchPortalWall } from "../ArchPortalWall";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";

/**
 * Zone 09 — The Ethics Archive (z: -190.0 .. -206.0)
 * Descending vaulted stone-and-walnut archival sanctuary connecting upper
 * Editorial/Publishing levels smoothly back down to the Grand Reading Lounge (y = 0).
 */
export function EthicsArchiveZone({
  materials,
}: {
  materials: InfiniteMaterialLibrary;
}) {
  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    return [
      { position: [-6.15, 0, -195.0], rotationY: Math.PI / 2, width: 3.4, height: 6.0, rows: 9 },
      { position: [6.15, 0, -195.0], rotationY: -Math.PI / 2, width: 3.4, height: 6.0, rows: 9 },
      { position: [-6.15, 0, -201.5], rotationY: Math.PI / 2, width: 3.4, height: 6.0, rows: 9 },
      { position: [6.15, 0, -201.5], rotationY: -Math.PI / 2, width: 3.4, height: 6.0, rows: 9 },
    ];
  }, []);

  return (
    <group name="zone-09-ethics-archive">
      {/* Ground slab + descending broad limestone staircase */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -198.0]} receiveShadow material={materials.marbleDarkMat}>
        <planeGeometry args={[13.2, 16.6]} />
      </mesh>
      {Array.from({ length: 16 }).map((_, s) => {
        const y = 6.3 - s * 0.41;
        const z = -190.6 - s * 0.85;
        return (
          <mesh key={s} position={[0, y, z]} material={materials.stoneMat} receiveShadow>
            <boxGeometry args={[5.4, 0.42, 0.92]} />
          </mesh>
        );
      })}
      {/* Brass handrails framing descent */}
      <mesh position={[-2.75, 3.6, -197.4]} rotation={[-0.45, 0, 0]} material={materials.brassMat}>
        <boxGeometry args={[0.08, 0.08, 15.2]} />
      </mesh>
      <mesh position={[2.75, 3.6, -197.4]} rotation={[-0.45, 0, 0]} material={materials.brassMat}>
        <boxGeometry args={[0.08, 0.08, 15.2]} />
      </mesh>

      {/* Vaulted stone-tinted archival walls */}
      <mesh position={[-6.55, 6.6, -198.0]} material={materials.stoneMat}>
        <boxGeometry args={[0.45, 13.4, 16.6]} />
      </mesh>
      <mesh position={[6.55, 6.6, -198.0]} material={materials.stoneMat}>
        <boxGeometry args={[0.45, 13.4, 16.6]} />
      </mesh>
      <mesh position={[0, 13.2, -198.0]} material={materials.ceilingMat}>
        <boxGeometry args={[13.4, 0.36, 16.6]} />
      </mesh>

      <FlutedPillar position={[-4.5, 0, -198.0]} height={13.15} radius={0.32} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
      <FlutedPillar position={[4.5, 0, -198.0]} height={13.15} radius={0.32} material={materials.stoneColMat} accentMaterial={materials.brassMat} />

      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={9108}
      />

      {/* Archway opening into Zone 10 (Grand Reading Lounge finale) */}
      <ArchPortalWall
        position={[0, 0, -206.0]}
        width={13.4}
        height={13.2}
        depth={0.62}
        archWidth={6.6}
        archSpringY={3.8}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />

      <pointLight position={[0, 8.2, -198.0]} intensity={36} distance={24} decay={1.6} color="#ebd0a0" />
    </group>
  );
}
