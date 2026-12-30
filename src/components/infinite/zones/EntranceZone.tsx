"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ArchedWindow } from "@/src/components/entrance/ArchedWindow";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { HeroEmergingBooks } from "@/src/components/entrance/HeroEmergingBooks";
import { ArchPortalWall } from "../ArchPortalWall";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";
import { cloneAndGroundModel, useSharedLibraryModels } from "../useSharedLibraryModels";

/**
 * Zone 01 — The Mysterious Entrance (z: +14 .. -11.55)
 * Preserves and extends the verified Photorealistic Entrance Prototype:
 * - Sunlit neoclassical limestone portico & steps
 * - True arch-cut sandstone facade matching the single Poly Haven double-arched door
 * - Inward-swinging door animation driven by continuous world scroll progress
 * - Veined clearcoat marble vestibule, chandelier, arched windows, god rays, props
 * - Opens at z = -11.55 via a grand walnut archway revealing Zone 02 (Grand Atrium)
 */
export function EntranceZone({
  materials,
  progressRef,
  reducedMotion,
}: {
  materials: InfiniteMaterialLibrary;
  progressRef: React.RefObject<number>;
  reducedMotion: boolean;
}) {
  const models = useSharedLibraryModels();
  const leftLeafRef = useRef<THREE.Object3D | null>(null);
  const rightLeafRef = useRef<THREE.Object3D | null>(null);
  const localEntranceProgressRef = useRef(0);

  const facadeGeo = useMemo(() => {
    const halfW = 12.4;
    const wallH = 7.4;
    const doorHalfW = 1.48;
    const springY = 2.98;

    const shape = new THREE.Shape();
    shape.moveTo(-halfW, 0);
    shape.lineTo(halfW, 0);
    shape.lineTo(halfW, wallH);
    shape.lineTo(-halfW, wallH);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-doorHalfW, 0);
    hole.lineTo(doorHalfW, 0);
    hole.lineTo(doorHalfW, springY);
    hole.absarc(0, springY, doorHalfW, 0, Math.PI, false);
    hole.lineTo(-doorHalfW, 0);
    shape.holes.push(hole);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.56,
      bevelEnabled: false,
      curveSegments: 32,
    });
    const uv = geo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * 0.14, uv.getY(i) * 0.14);
    }
    uv.needsUpdate = true;
    return geo;
  }, []);

  useEffect(() => () => facadeGeo.dispose(), [facadeGeo]);

  const instances = useMemo(() => {
    const doorAssembly = models.door.clone(true);
    doorAssembly.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    const doorScale = 1.56;
    doorAssembly.scale.setScalar(doorScale);
    doorAssembly.position.set(0.0442 * doorScale, 0.046 * doorScale, 0.04);

    return {
      doorAssembly,
      doorLeft: doorAssembly.getObjectByName("large_castle_door_left") ?? null,
      doorRight: doorAssembly.getObjectByName("large_castle_door_right") ?? null,
      chandelier: cloneAndGroundModel(models.chandelier, { targetHeight: 1.85, hangFromTop: true }),
      cabLeftA: cloneAndGroundModel(models.cabinet, { targetHeight: 4.35 }),
      cabLeftB: cloneAndGroundModel(models.cabinet, { targetHeight: 4.35 }),
      cabRight: cloneAndGroundModel(models.cabinet, { targetHeight: 4.35 }),
      consoleLeft: cloneAndGroundModel(models.console, { targetHeight: 0.96 }),
      consoleRight: cloneAndGroundModel(models.console, { targetHeight: 0.96 }),
      bust: cloneAndGroundModel(models.bust, { targetHeight: 0.62 }),
      oilLamp: cloneAndGroundModel(models.oilLamp, { targetHeight: 0.64 }),
      booksLeft: cloneAndGroundModel(models.books, { scale: 1.6, castShadow: false }),
      booksRight: cloneAndGroundModel(models.books, { scale: 1.6, castShadow: false }),
      clock: cloneAndGroundModel(models.clock, { targetHeight: 2.55 }),
      chairLeft: cloneAndGroundModel(models.armchair, { targetHeight: 1.08 }),
      chairRight: cloneAndGroundModel(models.armchair, { targetHeight: 1.08 }),
    };
  }, [models]);

  useFrame((_, rawDelta) => {
    leftLeafRef.current = instances.doorLeft;
    rightLeafRef.current = instances.doorRight;

    const delta = Math.min(rawDelta, 0.05);
    const p = progressRef.current ?? 0;

    // Map global 0.00 -> 0.095 progress into entrance 0 -> 1 for doors & hero books
    const localP = THREE.MathUtils.clamp(p / 0.095, 0, 1);
    localEntranceProgressRef.current = localP;

    const rawOpen = THREE.MathUtils.clamp((localP - 0.14) / 0.34, 0, 1);
    const ease = rawOpen * rawOpen * (3 - 2 * rawOpen);
    const targetAngle = ease * Math.PI * 0.56;

    if (leftLeafRef.current) {
      leftLeafRef.current.rotation.y = THREE.MathUtils.damp(
        leftLeafRef.current.rotation.y,
        targetAngle,
        4.5,
        delta,
      );
    }
    if (rightLeafRef.current) {
      rightLeafRef.current.rotation.y = THREE.MathUtils.damp(
        rightLeafRef.current.rotation.y,
        -targetAngle,
        4.5,
        delta,
      );
    }
  });

  return (
    <group name="zone-01-mysterious-entrance">
      {/* Solid widened sandstone facade covers entire portico width; no intruding sky sphere */}

      {/* Exterior stone terrace & ceremonial entry steps */}
      <mesh position={[0, -0.42, 9.0]} receiveShadow material={materials.stoneMat}>
        <boxGeometry args={[30, 0.4, 20]} />
      </mesh>
      <mesh position={[0, -0.18, 4.4]} receiveShadow castShadow material={materials.stoneMat}>
        <boxGeometry args={[12.4, 0.2, 2.8]} />
      </mesh>
      <mesh position={[0, -0.06, 2.6]} receiveShadow castShadow material={materials.stoneMat}>
        <boxGeometry args={[10.8, 0.2, 3.2]} />
      </mesh>
      <mesh position={[0, 0.01, 1.4]} receiveShadow material={materials.stoneMat}>
        <boxGeometry args={[9.2, 0.14, 2.8]} />
      </mesh>

      {/* Arch-cut classical sandstone facade wall */}
      <mesh
        geometry={facadeGeo}
        position={[0, 0, -0.08]}
        receiveShadow
        castShadow
        material={materials.stoneMat}
      />

      {/* Portico entablature & brass cornice */}
      <mesh position={[0, 6.22, 2.15]} castShadow receiveShadow material={materials.stoneMat}>
        <boxGeometry args={[20.5, 0.72, 4.5]} />
      </mesh>
      <mesh position={[0, 6.68, 2.2]} castShadow material={materials.brassMat}>
        <boxGeometry args={[20.8, 0.14, 4.7]} />
      </mesh>

      {/* 4 exterior fluted limestone columns */}
      <FlutedPillar position={[-4.95, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
      <FlutedPillar position={[-2.65, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
      <FlutedPillar position={[2.65, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
      <FlutedPillar position={[4.95, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />

      {/* Authentic CC0 Poly Haven double-arched wooden door + frame */}
      <primitive object={instances.doorAssembly} position={[0, 0, 0]} />

      {/* Interior vestibule marble floor & brass inlay runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -5.8]} receiveShadow material={materials.marbleFloorMat}>
        <planeGeometry args={[11.6, 12.2]} />
      </mesh>
      <mesh position={[-2.05, 0.008, -5.7]} material={materials.brassMat}>
        <boxGeometry args={[0.055, 0.012, 11.2]} />
      </mesh>
      <mesh position={[2.05, 0.008, -5.7]} material={materials.brassMat}>
        <boxGeometry args={[0.055, 0.012, 11.2]} />
      </mesh>

      {/* Velvety dark walnut side walls (recessed behind stone facade so zero bleed) */}
      <mesh position={[-5.45, 3.25, -5.82]} receiveShadow material={materials.panelWallMat}>
        <boxGeometry args={[0.42, 6.5, 11.45]} />
      </mesh>
      <mesh position={[5.45, 3.25, -5.82]} receiveShadow material={materials.panelWallMat}>
        <boxGeometry args={[0.42, 6.5, 11.45]} />
      </mesh>

      {/* Coffered dark walnut ceiling & beams */}
      <mesh position={[0, 6.45, -5.8]} material={materials.ceilingMat}>
        <boxGeometry args={[11.6, 0.35, 12.2]} />
      </mesh>
      {[-2.4, -5.6, -8.8].map((bz) => (
        <mesh key={bz} position={[0, 6.18, bz]} castShadow material={materials.walnutMat}>
          <boxGeometry args={[11.2, 0.38, 0.44]} />
        </mesh>
      ))}

      {/* Interior cornice trim */}
      <mesh position={[-5.18, 5.95, -5.8]} material={materials.brassMat}>
        <boxGeometry args={[0.12, 0.08, 11.8]} />
      </mesh>
      <mesh position={[5.18, 5.95, -5.8]} material={materials.brassMat}>
        <boxGeometry args={[0.12, 0.08, 11.8]} />
      </mesh>

      {/* Interior fluted columns */}
      <FlutedPillar position={[-4.55, 0, -6.35]} height={6.05} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />
      <FlutedPillar position={[4.55, 0, -6.35]} height={6.05} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />

      {/* Open semicircular archway connecting Zone 01 into Zone 02 (Grand Atrium) */}
      <ArchPortalWall
        position={[0, 0, -11.55]}
        width={11.4}
        height={6.6}
        depth={0.58}
        archWidth={5.8}
        archSpringY={3.2}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />

      {/* Tall sunlit arched window with god rays & floor sun pool */}
      <ArchedWindow
        position={[5.18, 0.85, -8.35]}
        rotationY={-Math.PI / 2}
        width={2.6}
        height={4.75}
        frameMaterial={materials.walnutMat}
        reducedMotion={reducedMotion}
        showRays
        rayIntensity={0.24}
        rayLength={8.4}
        rayTiltX={-Math.PI * 0.37}
        showFloorPool
      />

      {/* Entrance chandelier & verified CC0 furniture */}
      <primitive object={instances.chandelier} position={[0, 6.08, -5.6]} />
      <primitive object={instances.cabLeftA} position={[-4.65, 0, -4.45]} rotation={[0, Math.PI / 2, 0]} />
      <primitive object={instances.cabLeftB} position={[-4.65, 0, -8.35]} rotation={[0, Math.PI / 2, 0]} />
      <primitive object={instances.cabRight} position={[4.65, 0, -4.45]} rotation={[0, -Math.PI / 2, 0]} />
      <primitive object={instances.consoleLeft} position={[-3.38, 0, -6.35]} rotation={[0, Math.PI * 0.44, 0]} />
      <primitive object={instances.consoleRight} position={[3.38, 0, -6.35]} rotation={[0, -Math.PI * 0.44, 0]} />
      <primitive object={instances.bust} position={[-3.22, 0.96, -5.98]} rotation={[0, 0.95, 0]} />
      <primitive object={instances.oilLamp} position={[3.22, 0.96, -5.98]} />
      <primitive object={instances.booksLeft} position={[-3.36, 0.96, -6.58]} rotation={[0, Math.PI * 0.44, 0]} />
      <primitive object={instances.booksRight} position={[3.36, 0.96, -6.58]} rotation={[0, -Math.PI * 0.44, 0]} />
      <primitive object={instances.clock} position={[4.28, 0, -10.3]} rotation={[0, -Math.PI * 0.28, 0]} />
      <primitive object={instances.chairLeft} position={[-2.95, 0, -9.85]} rotation={[0, 0.85, 0]} />
      <primitive object={instances.chairRight} position={[2.95, 0, -9.85]} rotation={[0, -0.85, 0]} />

      {/* Three emerging hardcover volumes inside the vestibule */}
      <HeroEmergingBooks progressRef={localEntranceProgressRef} reducedMotion={reducedMotion} />

      {/* Local practical lights inside Entrance Zone */}
      <pointLight position={[0, 4.35, -5.6]} intensity={32} distance={18} decay={1.7} color="#ffd494" />
      <pointLight position={[3.22, 1.65, -5.98]} intensity={7} distance={8} decay={2} color="#ffca78" />
    </group>
  );
}
