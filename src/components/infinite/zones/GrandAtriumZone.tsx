"use client";

import { useMemo } from "react";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { ArchPortalWall } from "../ArchPortalWall";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

/**
 * Zone 02 — The Grand Atrium (z: -11.5 .. -34.0)
 * Enormous multi-level classical hall (18m wide × 13.5m high):
 * - Ground + mezzanine balcony level (y = 6.5m) with brass balustrades & connecting cross-bridge
 * - Vaulted sunlit glass skylight ceiling casting bright golden daylight into the nave
 * - Floor-to-ceiling InstancedMesh bookshelves across BOTH architectural tiers
 * - Paired grand CC0 chandeliers, carved cabinets, and reading armchairs
 * - Grand marble stair flanks leading visually upward toward upper floors
 */
export function GrandAtriumZone({
  materials,
}: {
  materials: InfiniteMaterialLibrary;
}) {
  const models = useSharedLibraryModels();

  const props = useMemo(
    () => ({
      ch1: cloneAndGroundModel(models.chandelier, { targetHeight: 2.35, hangFromTop: true, castShadow: false }),
      ch2: cloneAndGroundModel(models.chandelier, { targetHeight: 2.35, hangFromTop: true, castShadow: false }),
      chair1: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chair2: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chair3: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      chair4: cloneAndGroundModel(models.armchair, { targetHeight: 1.08, castShadow: false }),
      bust: cloneAndGroundModel(models.bust, { targetHeight: 0.78, castShadow: false }),
    }),
    [models],
  );

  // Floor-to-ceiling instanced shelving along both ground and upper balcony tiers
  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    const units: InstancedShelfUnit[] = [];
    const bays = [-15.2, -19.2, -23.2, -27.2, -31.0];
    bays.forEach((bz) => {
      // Ground tier left & right
      units.push({ position: [-8.65, 0, bz], rotationY: Math.PI / 2, width: 3.4, height: 5.6, rows: 9 });
      units.push({ position: [8.65, 0, bz], rotationY: -Math.PI / 2, width: 3.4, height: 5.6, rows: 9 });
      // Upper balcony tier left & right (y = 6.5m)
      units.push({ position: [-8.65, 6.5, bz], rotationY: Math.PI / 2, width: 3.4, height: 5.2, rows: 8 });
      units.push({ position: [8.65, 6.5, bz], rotationY: -Math.PI / 2, width: 3.4, height: 5.2, rows: 8 });
    });
    return units;
  }, []);

  return (
    <group name="zone-02-grand-atrium">
      {/* Monumental veined marble atrium floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -22.8]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[18.2, 23.0]} />
      </mesh>
      {/* Central inlaid marble & brass axial carpet runner */}
      <mesh position={[0, 0.01, -22.8]} material={materials.marbleDarkMat} receiveShadow>
        <boxGeometry args={[4.4, 0.014, 22.8]} />
      </mesh>
      <mesh position={[-2.24, 0.012, -22.8]} material={materials.brassMat}>
        <boxGeometry args={[0.07, 0.016, 22.8]} />
      </mesh>
      <mesh position={[2.24, 0.012, -22.8]} material={materials.brassMat}>
        <boxGeometry args={[0.07, 0.016, 22.8]} />
      </mesh>

      {/* Towering outer paneled walls (13.6m high) */}
      <mesh position={[-9.0, 6.8, -22.8]} receiveShadow material={materials.panelWallLongMat}>
        <boxGeometry args={[0.45, 13.6, 23.0]} />
      </mesh>
      <mesh position={[9.0, 6.8, -22.8]} receiveShadow material={materials.panelWallLongMat}>
        <boxGeometry args={[0.45, 13.6, 23.0]} />
      </mesh>

      {/* Upper-floor balcony mezzanine walkways (y = 6.5m) */}
      <mesh position={[-7.0, 6.38, -22.8]} receiveShadow material={materials.walnutMat}>
        <boxGeometry args={[3.9, 0.28, 22.6]} />
      </mesh>
      <mesh position={[7.0, 6.38, -22.8]} receiveShadow material={materials.walnutMat}>
        <boxGeometry args={[3.9, 0.28, 22.6]} />
      </mesh>
      {/* Brass balcony balustrades */}
      <mesh position={[-5.1, 7.45, -22.8]} material={materials.brassMat}>
        <boxGeometry args={[0.08, 0.08, 22.6]} />
      </mesh>
      <mesh position={[5.1, 7.45, -22.8]} material={materials.brassMat}>
        <boxGeometry args={[0.08, 0.08, 22.6]} />
      </mesh>
      {[-14, -17, -20, -23, -26, -29, -32].map((pz) => (
        <group key={pz}>
          <mesh position={[-5.1, 6.96, pz]} material={materials.bronzeMat}>
            <boxGeometry args={[0.05, 0.94, 0.05]} />
          </mesh>
          <mesh position={[5.1, 6.96, pz]} material={materials.bronzeMat}>
            <boxGeometry args={[0.05, 0.94, 0.05]} />
          </mesh>
        </group>
      ))}

      {/* Connecting upper-floor sky bridge spanning across the atrium nave */}
      <mesh position={[0, 6.38, -22.8]} material={materials.walnutMat} castShadow receiveShadow>
        <boxGeometry args={[10.4, 0.34, 2.6]} />
      </mesh>
      <mesh position={[0, 7.45, -21.55]} material={materials.brassMat}>
        <boxGeometry args={[10.2, 0.08, 0.08]} />
      </mesh>
      <mesh position={[0, 7.45, -24.05]} material={materials.brassMat}>
        <boxGeometry args={[10.2, 0.08, 0.08]} />
      </mesh>

      {/* Grand glass skylight atrium ceiling with dark walnut coffer ribs */}
      <mesh position={[-6.8, 13.4, -22.8]} material={materials.ceilingMat}>
        <boxGeometry args={[4.6, 0.4, 23.0]} />
      </mesh>
      <mesh position={[6.8, 13.4, -22.8]} material={materials.ceilingMat}>
        <boxGeometry args={[4.6, 0.4, 23.0]} />
      </mesh>
      <mesh position={[0, 13.5, -22.8]} rotation={[Math.PI / 2, 0, 0]} material={materials.skylightGlassMat}>
        <planeGeometry args={[9.0, 22.8]} />
      </mesh>
      {[-14.5, -18.5, -22.5, -26.5, -30.5].map((rz) => (
        <mesh key={rz} position={[0, 13.25, rz]} material={materials.walnutMat}>
          <boxGeometry args={[17.8, 0.38, 0.46]} />
        </mesh>
      ))}

      {/* Monumental twin-tier fluted walnut colonnade */}
      {[-15.5, -22.8, -30.0].map((cz) => (
        <group key={cz}>
          <FlutedPillar position={[-5.15, 0, cz]} height={6.35} radius={0.34} material={materials.walnutMat} accentMaterial={materials.brassMat} />
          <FlutedPillar position={[5.15, 0, cz]} height={6.35} radius={0.34} material={materials.walnutMat} accentMaterial={materials.brassMat} />
          <FlutedPillar position={[-5.15, 6.5, cz]} height={6.55} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />
          <FlutedPillar position={[5.15, 6.5, cz]} height={6.55} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />
        </group>
      ))}

      {/* Architectural grand flanking marble stairways rising visually to balcony tier */}
      {[-1, 1].map((side) => (
        <group key={side}>
          {Array.from({ length: 12 }).map((_, s) => (
            <mesh
              key={s}
              position={[side * 6.95, 0.27 + s * 0.52, -26.0 - s * 0.52]}
              material={materials.stoneMat}
              receiveShadow
            >
              <boxGeometry args={[1.38, 0.54, 0.56]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* Central sculptural marble bust pedestal */}
      <mesh position={[0, 0.65, -22.8]} material={materials.stoneMat} castShadow receiveShadow>
        <boxGeometry args={[1.15, 1.3, 1.15]} />
      </mesh>
      <mesh position={[0, 1.32, -22.8]} material={materials.brassMat}>
        <boxGeometry args={[1.25, 0.06, 1.25]} />
      </mesh>
      <primitive object={props.bust} position={[0, 1.35, -22.8]} />

      {/* Paired chandeliers & reading seating bays */}
      <primitive object={props.ch1} position={[0, 13.15, -17.6]} />
      <primitive object={props.ch2} position={[0, 13.15, -28.0]} />
      <primitive object={props.chair1} position={[-3.35, 0, -18.5]} rotation={[0, 0.72, 0]} />
      <primitive object={props.chair2} position={[3.35, 0, -18.5]} rotation={[0, -0.72, 0]} />
      <primitive object={props.chair3} position={[-3.35, 0, -27.2]} rotation={[0, 0.72, 0]} />
      <primitive object={props.chair4} position={[3.35, 0, -27.2]} rotation={[0, -0.72, 0]} />

      {/* Floor-to-ceiling instanced bookshelves on both tiers */}
      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={2048}
      />

      {/* Archway portal leading directly into Zone 03 (Eight Research Wings) */}
      <ArchPortalWall
        position={[0, 0, -34.0]}
        width={18.4}
        height={13.6}
        depth={0.68}
        archWidth={6.6}
        archSpringY={3.8}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />

      {/* Warm atrium illumination (balanced skylights + chandelier pools) */}
      <pointLight position={[0, 9.8, -17.6]} intensity={55} distance={28} decay={1.6} color="#ffe0ad" />
      <pointLight position={[0, 9.8, -28.0]} intensity={55} distance={28} decay={1.6} color="#ffe0ad" />
    </group>
  );
}
