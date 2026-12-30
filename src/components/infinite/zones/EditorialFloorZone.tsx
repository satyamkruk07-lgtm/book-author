"use client";

import { useMemo } from "react";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { ArchPortalWall } from "../ArchPortalWall";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

/**
 * Zone 05 — The Editorial Floor (z: -90.0 .. -112.0, elevated at y = 6.5m)
 * Upper-level architectural gallery connected directly from the grand staircase
 * overlooking Zone 04. Houses carved walnut desks, reading armchairs, oil lamps,
 * and classical bookcases framing the HTML Editorial Team directory cards.
 */
export function EditorialFloorZone({
  materials,
}: {
  materials: InfiniteMaterialLibrary;
}) {
  const models = useSharedLibraryModels();
  const props = useMemo(
    () => ({
      ch: cloneAndGroundModel(models.chandelier, { targetHeight: 1.9, hangFromTop: true, castShadow: false }),
      consoleL: cloneAndGroundModel(models.console, { targetHeight: 0.96, castShadow: false }),
      consoleR: cloneAndGroundModel(models.console, { targetHeight: 0.96, castShadow: false }),
      lampL: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.62, castShadow: false }),
      lampR: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.62, castShadow: false }),
      chairL: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chairR: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      bust: cloneAndGroundModel(models.bust, { targetHeight: 0.68, castShadow: false }),
    }),
    [models],
  );

  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    const units: InstancedShelfUnit[] = [];
    [-95.0, -101.0, -107.0].forEach((sz) => {
      units.push({ position: [-6.45, 6.5, sz], rotationY: Math.PI / 2, width: 3.6, height: 5.0, rows: 8 });
      units.push({ position: [6.45, 6.5, sz], rotationY: -Math.PI / 2, width: 3.6, height: 5.0, rows: 8 });
    });
    return units;
  }, []);

  return (
    <group name="zone-05-editorial-floor">
      {/* Elevated walnut & inlaid marble floor slab (y = 6.5m) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 6.5, -101.0]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[14.0, 22.8]} />
      </mesh>
      <mesh position={[0, 6.32, -101.0]} material={materials.walnutDeepMat}>
        <boxGeometry args={[14.2, 0.34, 22.8]} />
      </mesh>
      <mesh position={[0, 6.51, -101.0]} material={materials.marbleDarkMat}>
        <boxGeometry args={[3.8, 0.015, 22.4]} />
      </mesh>

      {/* Outer walls & coffered ceiling */}
      <mesh position={[-6.9, 10.0, -101.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 7.2, 22.8]} />
      </mesh>
      <mesh position={[6.9, 10.0, -101.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 7.2, 22.8]} />
      </mesh>
      <mesh position={[0, 13.5, -101.0]} material={materials.ceilingMat}>
        <boxGeometry args={[14.2, 0.36, 22.8]} />
      </mesh>

      {/* Columns lining the editorial hall */}
      {[-95.0, -101.0, -107.0].map((cz) => (
        <group key={cz}>
          <FlutedPillar position={[-4.55, 6.5, cz]} height={7.02} radius={0.25} material={materials.walnutMat} accentMaterial={materials.brassMat} />
          <FlutedPillar position={[4.55, 6.5, cz]} height={7.02} radius={0.25} material={materials.walnutMat} accentMaterial={materials.brassMat} />
        </group>
      ))}

      {/* Console tables, oil lamps, founder bust pedestal & reading chairs */}
      <primitive object={props.consoleL} position={[-3.35, 6.5, -98.5]} rotation={[0, Math.PI / 2, 0]} />
      <primitive object={props.consoleR} position={[3.35, 6.5, -98.5]} rotation={[0, -Math.PI / 2, 0]} />
      <primitive object={props.lampL} position={[-3.35, 7.46, -98.2]} />
      <primitive object={props.lampR} position={[3.35, 7.46, -98.2]} />
      <primitive object={props.chairL} position={[-2.95, 6.5, -104.5]} rotation={[0, 0.65, 0]} />
      <primitive object={props.chairR} position={[2.95, 6.5, -104.5]} rotation={[0, -0.65, 0]} />
      <mesh position={[0, 7.05, -101.0]} material={materials.stoneMat}>
        <boxGeometry args={[0.92, 1.1, 0.92]} />
      </mesh>
      <primitive object={props.bust} position={[0, 7.6, -101.0]} />

      <primitive object={props.ch} position={[0, 13.32, -101.0]} />

      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={5102}
      />

      {/* Archway into Zone 06 (Seven Publishing Chambers) */}
      <ArchPortalWall
        position={[0, 6.5, -112.0]}
        width={14.4}
        height={7.2}
        depth={0.62}
        archWidth={5.6}
        archSpringY={3.2}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />

      <pointLight position={[0, 11.4, -101.0]} intensity={42} distance={24} decay={1.6} color="#ffe0a8" />
    </group>
  );
}
