"use client";

import { useMemo } from "react";
import { ArchedWindow } from "@/src/components/entrance/ArchedWindow";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { ArchPortalWall } from "../ArchPortalWall";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

/**
 * Zone 07 — The Manuscript Studio (z: -154.0 .. -174.0, y = 6.5m)
 * Warm, intimate author preparation hall with carved walnut consoles,
 * glowing brass oil lamps, sunlit arched window, Gothic bookcases, and armchairs.
 */
export function ManuscriptStudioZone({
  materials,
  reducedMotion,
}: {
  materials: InfiniteMaterialLibrary;
  reducedMotion: boolean;
}) {
  const models = useSharedLibraryModels();
  const props = useMemo(
    () => ({
      consoleL: cloneAndGroundModel(models.console, { targetHeight: 0.96, castShadow: false }),
      consoleR: cloneAndGroundModel(models.console, { targetHeight: 0.96, castShadow: false }),
      lampL: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.62, castShadow: false }),
      lampR: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.62, castShadow: false }),
      booksL: cloneAndGroundModel(models.books, { scale: 1.5, castShadow: false }),
      booksR: cloneAndGroundModel(models.books, { scale: 1.5, castShadow: false }),
      clock: cloneAndGroundModel(models.clock, { targetHeight: 2.5, castShadow: false }),
      ch: cloneAndGroundModel(models.chandelier, { targetHeight: 1.85, hangFromTop: true, castShadow: false }),
    }),
    [models],
  );

  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    return [
      { position: [-6.15, 6.5, -160.0], rotationY: Math.PI / 2, width: 3.6, height: 5.0, rows: 8 },
      { position: [-6.15, 6.5, -168.0], rotationY: Math.PI / 2, width: 3.6, height: 5.0, rows: 8 },
      { position: [6.15, 6.5, -160.0], rotationY: -Math.PI / 2, width: 3.6, height: 5.0, rows: 8 },
    ];
  }, []);

  return (
    <group name="zone-07-manuscript-studio">
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 6.5, -164.0]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[13.2, 20.6]} />
      </mesh>
      <mesh position={[0, 6.32, -164.0]} material={materials.walnutDeepMat}>
        <boxGeometry args={[13.4, 0.34, 20.6]} />
      </mesh>

      <mesh position={[-6.55, 9.85, -164.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 6.9, 20.6]} />
      </mesh>
      <mesh position={[6.55, 9.85, -164.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 6.9, 20.6]} />
      </mesh>
      <mesh position={[0, 13.2, -164.0]} material={materials.ceilingMat}>
        <boxGeometry args={[13.4, 0.36, 20.6]} />
      </mesh>

      <ArchedWindow
        position={[6.28, 7.35, -168.0]}
        rotationY={-Math.PI / 2}
        width={2.5}
        height={4.4}
        frameMaterial={materials.walnutMat}
        reducedMotion={reducedMotion}
        showRays
        rayIntensity={0.2}
        rayLength={7.0}
        rayTiltX={-Math.PI * 0.37}
      />

      <FlutedPillar position={[-4.6, 6.5, -164.0]} height={6.65} radius={0.24} material={materials.walnutMat} accentMaterial={materials.brassMat} />
      <FlutedPillar position={[4.6, 6.5, -164.0]} height={6.65} radius={0.24} material={materials.walnutMat} accentMaterial={materials.brassMat} />

      <primitive object={props.ch} position={[0, 13.02, -164.0]} />
      <primitive object={props.consoleL} position={[-3.45, 6.5, -164.0]} rotation={[0, Math.PI / 2, 0]} />
      <primitive object={props.consoleR} position={[3.45, 6.5, -164.0]} rotation={[0, -Math.PI / 2, 0]} />
      <primitive object={props.lampL} position={[-3.45, 7.46, -163.65]} />
      <primitive object={props.lampR} position={[3.45, 7.46, -163.65]} />
      <primitive object={props.booksL} position={[-3.45, 7.46, -164.3]} rotation={[0, Math.PI / 2, 0]} />
      <primitive object={props.booksR} position={[3.45, 7.46, -164.3]} rotation={[0, -Math.PI / 2, 0]} />
      <primitive object={props.clock} position={[-4.85, 6.5, -172.2]} rotation={[0, 0.45, 0]} />

      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={7102}
      />

      <ArchPortalWall
        position={[0, 6.5, -174.0]}
        width={13.4}
        height={6.9}
        depth={0.62}
        archWidth={5.4}
        archSpringY={3.1}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />

      <pointLight position={[0, 11.2, -164.0]} intensity={36} distance={22} decay={1.6} color="#ffe0ad" />
    </group>
  );
}
