"use client";

import { useMemo } from "react";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { PUBLISHING_CHAMBERS } from "@/src/lib/infinite-library/content";
import { ArchPortalWall } from "../ArchPortalWall";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

/**
 * Zone 06 — The Seven Publishing Chambers (z: -112.0 .. -154.0, y = 6.5m)
 * Long vaulted publishing corridor containing 7 distinct illuminated arched bays
 * corresponding one-to-one with each publishing stage.
 */
export function PublishingChambersZone({
  materials,
  activeChamberIndex,
}: {
  materials: InfiniteMaterialLibrary;
  activeChamberIndex: number;
}) {
  const models = useSharedLibraryModels();
  const artifacts = useMemo(
    () =>
      PUBLISHING_CHAMBERS.map(() => ({
        lamp: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.62, castShadow: false }),
        books: cloneAndGroundModel(models.books, { scale: 1.4, castShadow: false }),
      })),
    [models.books, models.oilLamp],
  );

  return (
    <group name="zone-06-publishing-chambers">
      {/* Continuous vaulted corridor marble floor & dark walnut walls */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 6.5, -133.0]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[12.4, 42.6]} />
      </mesh>
      <mesh position={[0, 6.32, -133.0]} material={materials.walnutDeepMat}>
        <boxGeometry args={[12.6, 0.34, 42.6]} />
      </mesh>
      <mesh position={[0, 6.51, -133.0]} material={materials.marbleDarkMat}>
        <boxGeometry args={[2.8, 0.015, 42.2]} />
      </mesh>

      <mesh position={[-6.1, 9.8, -133.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 6.9, 42.6]} />
      </mesh>
      <mesh position={[6.1, 9.8, -133.0]} material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 6.9, 42.6]} />
      </mesh>
      <mesh position={[0, 13.2, -133.0]} material={materials.ceilingMat}>
        <boxGeometry args={[12.6, 0.36, 42.6]} />
      </mesh>

      {/* Seven individually illuminated publishing chambers */}
      {PUBLISHING_CHAMBERS.map((ch, i) => {
        const sign = ch.side === "left" ? -1 : 1;
        const isActive = activeChamberIndex === i;
        return (
          <group key={ch.id}>
            {/* Transverse brass-trimmed arch rib spanning wall-to-wall cleanly */}
            <mesh position={[0, 12.92, ch.z - 3.0]} material={materials.walnutMat}>
              <boxGeometry args={[12.4, 0.44, 0.46]} />
            </mesh>
            <FlutedPillar
              position={[-4.2, 6.5, ch.z - 3.0]}
              height={6.32}
              radius={0.23}
              material={materials.walnutMat}
              accentMaterial={materials.brassMat}
            />
            <FlutedPillar
              position={[4.2, 6.5, ch.z - 3.0]}
              height={6.32}
              radius={0.23}
              material={materials.walnutMat}
              accentMaterial={materials.brassMat}
            />

            {/* Architectural wall-mounted niche doorway (pilasters grounded to floor + recessed back) */}
            <group
              position={[sign * 5.84, 6.5, ch.z]}
              rotation={[0, sign === -1 ? Math.PI / 2 : -Math.PI / 2, 0]}
            >
              <mesh position={[0, 1.55, 0.02]} material={materials.walnutDeepMat}>
                <planeGeometry args={[2.9, 3.1]} />
              </mesh>
              <mesh position={[0, 3.1, 0.02]} material={materials.walnutDeepMat}>
                <circleGeometry args={[1.45, 28, 0, Math.PI]} />
              </mesh>
              <mesh position={[-1.48, 1.55, 0.08]} material={materials.walnutMat}>
                <boxGeometry args={[0.2, 3.1, 0.18]} />
              </mesh>
              <mesh position={[1.48, 1.55, 0.08]} material={materials.walnutMat}>
                <boxGeometry args={[0.2, 3.1, 0.18]} />
              </mesh>
              <mesh position={[0, 3.1, 0.1]} material={materials.brassMat}>
                <torusGeometry args={[1.48, isActive ? 0.075 : 0.05, 10, 32, Math.PI]} />
              </mesh>
            </group>

            {/* Chamber display pedestal holding lamp & reference encyclopedia set */}
            <mesh position={[sign * 3.85, 7.04, ch.z]} material={materials.stoneMat}>
              <boxGeometry args={[0.98, 1.08, 0.98]} />
            </mesh>
            <mesh position={[sign * 3.85, 7.59, ch.z]} material={materials.brassMat}>
              <boxGeometry args={[1.08, 0.05, 1.08]} />
            </mesh>
            <primitive object={artifacts[i].lamp} position={[sign * 3.85, 7.62, ch.z - 0.16]} />
            <primitive object={artifacts[i].books} position={[sign * 3.85, 7.62, ch.z + 0.18]} rotation={[0, sign * 0.45, 0]} />

            {/* Subtle warm station pool (intensifies as camera passes) */}
            {isActive || i % 2 === 0 ? (
              <pointLight
                position={[sign * 3.1, 10.6, ch.z]}
                intensity={isActive ? 28 : 14}
                distance={13}
                decay={1.7}
                color={ch.lightColor}
              />
            ) : null}
          </group>
        );
      })}

      {/* Portal into Zone 07 (Manuscript Studio) */}
      <ArchPortalWall
        position={[0, 6.5, -154.0]}
        width={12.6}
        height={6.9}
        depth={0.62}
        archWidth={5.2}
        archSpringY={3.1}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />
    </group>
  );
}
