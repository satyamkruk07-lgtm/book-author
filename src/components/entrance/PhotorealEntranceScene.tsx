"use client";

import { Environment, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { ArchedWindow } from "./ArchedWindow";
import { loadLocalPBRSet } from "./entrance-pbr";
import { FlutedPillar } from "./FlutedPillar";
import { HeroEmergingBooks } from "./HeroEmergingBooks";
import { LibraryAssets } from "./LibraryAssets";

const CAM_POS_POINTS = [
  [0, 2.55, 13.6],    // Outside sunlit neoclassical stone portico (full columns & steps)
  [0, 2.38, 6.2],     // Ascending limestone entry steps toward arched double doors
  [0, 2.36, 1.35],    // Passing through open authentic wooden double doors
  [0.08, 2.45, -0.8], // Stepping beneath coffered beams onto monumental veined marble
  [0.0, 2.34, -1.35], // Wide architectural magazine framing: chandelier, windows, props & 3 books
] as const;

const CAM_LOOK_POINTS = [
  [0, 2.65, 0],
  [0, 2.35, -2.5],
  [0, 2.32, -8.2],
  [0, 2.3, -8.8],
  [0, 2.28, -8.5],
] as const;

function createExteriorSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "#8eb4d6");
    grad.addColorStop(0.42, "#cfe0ec");
    grad.addColorStop(0.75, "#f3e6cf");
    grad.addColorStop(1, "#e2cfa8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Builds a true semicircular arch-cut stone facade wall matching the exact
 * dimensions of the scaled Poly Haven `large_castle_door` (s = 1.56).
 */
function createArchedFacadeGeometry(): THREE.ExtrudeGeometry {
  const halfW = 8.4;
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
  // Normalize UVs roughly into repeatable world-meter scale so sandstone blocks stay proportional
  const uv = geo.attributes.uv as THREE.BufferAttribute;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, uv.getX(i) * 0.14, uv.getY(i) * 0.14);
  }
  uv.needsUpdate = true;
  return geo;
}

export type PhotorealEntranceSceneProps = {
  targetProgressRef: React.RefObject<number>;
  currentProgressRef: React.RefObject<number>;
  pointerRef: React.RefObject<{ x: number; y: number }>;
  reducedMotion: boolean;
  isMobile: boolean;
};

export function PhotorealEntranceScene({
  targetProgressRef,
  currentProgressRef,
  pointerRef,
  reducedMotion,
  isMobile,
}: PhotorealEntranceSceneProps) {
  const curves = useMemo(() => {
    return {
      pos: new THREE.CatmullRomCurve3(
        CAM_POS_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        false,
        "catmullrom",
        0.45,
      ),
      look: new THREE.CatmullRomCurve3(
        CAM_LOOK_POINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        false,
        "catmullrom",
        0.45,
      ),
    };
  }, []);

  const tmpPos = useRef(new THREE.Vector3());
  const tmpLook = useRef(new THREE.Vector3());
  const smoothLook = useRef(new THREE.Vector3(0, 2.65, 0));
  const initialized = useRef(false);

  // Load real photographed CC0 1K PBR sets locally from /public/assets/library/textures/
  const materials = useMemo(() => {
    const woodPanels = loadLocalPBRSet("dark_paneled_wood", 2.0, 1.25);
    const walnut = loadLocalPBRSet("american_walnut_veneer", 1, 1.5);
    const marble = loadLocalPBRSet("marble_tiles", 1.85, 1.85);
    const stone = loadLocalPBRSet("large_sandstone_blocks_01", 2.0, 1.5);
    const stoneColumn = loadLocalPBRSet("large_sandstone_blocks_01", 1.0, 1.2);
    const exteriorSkyTex = createExteriorSkyTexture();
    const archedFacadeGeo = createArchedFacadeGeometry();

    // Rich velvety dark walnut paneling (no glossy plastic chocolate-bar grid)
    const panelWallMat = new THREE.MeshStandardMaterial({
      map: woodPanels.map,
      normalMap: woodPanels.normalMap,
      roughnessMap: woodPanels.roughnessMap,
      aoMap: woodPanels.aoMap,
      color: "#6e4f3a",
      roughness: 0.86,
      metalness: 0.04,
      envMapIntensity: 0.42,
    });

    // Satin architectural walnut for columns, beams, casings
    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnut.map,
      normalMap: walnut.normalMap,
      roughnessMap: walnut.roughnessMap,
      aoMap: walnut.aoMap,
      color: "#5f3f29",
      roughness: 0.68,
      metalness: 0.06,
      envMapIntensity: 0.52,
    });

    // Grand monumental veined marble slabs with soft architectural sheen
    const marbleFloorMat = new THREE.MeshPhysicalMaterial({
      map: marble.map,
      normalMap: marble.normalMap,
      roughnessMap: marble.roughnessMap,
      aoMap: marble.aoMap,
      color: "#d8cebd",
      roughness: 0.24,
      metalness: 0.05,
      clearcoat: 0.58,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.2,
    });

    // Warm sunlit neoclassical limestone exterior facade & steps
    const stoneMat = new THREE.MeshStandardMaterial({
      map: stone.map,
      normalMap: stone.normalMap,
      roughnessMap: stone.roughnessMap,
      aoMap: stone.aoMap,
      color: "#e2d4bc",
      roughness: 0.82,
      metalness: 0.02,
      envMapIntensity: 0.82,
    });

    const stoneColMat = new THREE.MeshStandardMaterial({
      map: stoneColumn.map,
      normalMap: stoneColumn.normalMap,
      roughnessMap: stoneColumn.roughnessMap,
      aoMap: stoneColumn.aoMap,
      color: "#e5d8c2",
      roughness: 0.78,
      metalness: 0.02,
      envMapIntensity: 0.86,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: "#c8a361",
      roughness: 0.24,
      metalness: 0.9,
      envMapIntensity: 1.25,
    });

    const ceilingMat = new THREE.MeshStandardMaterial({
      map: woodPanels.map,
      normalMap: woodPanels.normalMap,
      roughnessMap: woodPanels.roughnessMap,
      color: "#432c1d",
      roughness: 0.78,
      metalness: 0.04,
      envMapIntensity: 0.38,
    });

    const exteriorSkyMat = new THREE.MeshBasicMaterial({
      map: exteriorSkyTex,
      side: THREE.BackSide,
      toneMapped: false,
    });

    return {
      sets: [woodPanels, walnut, marble, stone, stoneColumn],
      exteriorSkyTex,
      archedFacadeGeo,
      panelWallMat,
      walnutMat,
      marbleFloorMat,
      stoneMat,
      stoneColMat,
      brassMat,
      ceilingMat,
      exteriorSkyMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      materials.sets.forEach((s) => s.dispose());
      materials.exteriorSkyTex.dispose();
      materials.archedFacadeGeo.dispose();
      materials.panelWallMat.dispose();
      materials.walnutMat.dispose();
      materials.marbleFloorMat.dispose();
      materials.stoneMat.dispose();
      materials.stoneColMat.dispose();
      materials.brassMat.dispose();
      materials.ceilingMat.dispose();
      materials.exteriorSkyMat.dispose();
    };
  }, [materials]);

  // Continuous cinematic entrance camera interpolation (zero React state per frame)
  useFrame((state, rawDelta) => {
    const cam = state.camera;
    const delta = Math.min(rawDelta, 0.05);
    const target = targetProgressRef.current ?? 0;

    if (reducedMotion) {
      currentProgressRef.current = target;
    } else {
      currentProgressRef.current = THREE.MathUtils.damp(
        currentProgressRef.current ?? 0,
        target,
        3.2,
        delta,
      );
    }

    const t = THREE.MathUtils.clamp(currentProgressRef.current ?? 0, 0, 1);
    curves.pos.getPointAt(t, tmpPos.current);
    curves.look.getPointAt(t, tmpLook.current);

    if (!reducedMotion && !isMobile) {
      tmpPos.current.x += (pointerRef.current?.x ?? 0) * 0.24;
      tmpPos.current.y += (pointerRef.current?.y ?? 0) * -0.09;
      tmpLook.current.x += (pointerRef.current?.x ?? 0) * 0.32;
    }

    if (!initialized.current || reducedMotion) {
      cam.position.copy(tmpPos.current);
      smoothLook.current.copy(tmpLook.current);
      initialized.current = true;
    } else {
      cam.position.x = THREE.MathUtils.damp(cam.position.x, tmpPos.current.x, 4.5, delta);
      cam.position.y = THREE.MathUtils.damp(cam.position.y, tmpPos.current.y, 4.5, delta);
      cam.position.z = THREE.MathUtils.damp(cam.position.z, tmpPos.current.z, 4.5, delta);

      smoothLook.current.x = THREE.MathUtils.damp(smoothLook.current.x, tmpLook.current.x, 4.5, delta);
      smoothLook.current.y = THREE.MathUtils.damp(smoothLook.current.y, tmpLook.current.y, 4.5, delta);
      smoothLook.current.z = THREE.MathUtils.damp(smoothLook.current.z, tmpLook.current.z, 4.5, delta);
    }

    cam.lookAt(smoothLook.current);
  });

  return (
    <>
      <color attach="background" args={["#e6dcc8"]} />
      <fog attach="fog" args={["#dfd0b4", 24, 62]} />

      {/* Exterior sunlit afternoon sky dome visible above & beside the portico */}
      <mesh material={materials.exteriorSkyMat} scale={[48, 48, 48]}>
        <sphereGeometry args={[1, 24, 16]} />
      </mesh>

      {/* Real photographed interior Reading Room HDRI (local CC0 1K HDR) */}
      <Environment
        files="/assets/library/hdri/reading_room_1k.hdr"
        environmentIntensity={0.78}
      />

      {/* Bright warm sky/earth ambient bounce */}
      <hemisphereLight args={["#fff5e0", "#4d3927", 0.68]} />

      {/* Dramatic golden afternoon sunlight bathing exterior portico & streaming into atrium */}
      <directionalLight
        position={[11, 11.5, 9.0]}
        intensity={3.15}
        color="#ffe5ba"
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={38}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* Subtle warm exterior fill so limestone columns and carved doors glow in daylight */}
      <directionalLight
        position={[-7, 5.5, 14]}
        intensity={0.95}
        color="#e8eff8"
      />

      {/* Warm chandelier practical filling the walnut atrium */}
      <pointLight
        position={[0, 4.35, -5.6]}
        intensity={30}
        distance={18}
        decay={1.7}
        color="#ffd494"
      />

      {/* Warm practical glow around the midground right console vintage oil lamp */}
      <pointLight
        position={[3.22, 1.65, -5.98]}
        intensity={7.5}
        distance={8}
        decay={2}
        color="#ffca78"
      />

      {/* Gentle fill bouncing off marble floor toward emerging hero books */}
      <pointLight
        position={[-1.2, 2.75, -4.3]}
        intensity={12}
        distance={12}
        decay={1.6}
        color="#f8e1be"
      />

      {/* ============ EXTERIOR CLASSICAL STONE PORTICO (z: +0.2 .. +15) ============ */}
      <group name="exterior-portico">
        {/* Grand exterior paved forecourt & entry terrace */}
        <mesh position={[0, -0.42, 9.0]} receiveShadow material={materials.stoneMat}>
          <boxGeometry args={[30, 0.4, 20]} />
        </mesh>
        {/* Ceremonial stepped limestone entry apron */}
        <mesh position={[0, -0.18, 4.4]} receiveShadow castShadow material={materials.stoneMat}>
          <boxGeometry args={[12.4, 0.2, 2.8]} />
        </mesh>
        <mesh position={[0, -0.06, 2.6]} receiveShadow castShadow material={materials.stoneMat}>
          <boxGeometry args={[10.8, 0.2, 3.2]} />
        </mesh>
        <mesh position={[0, 0.01, 1.4]} receiveShadow material={materials.stoneMat}>
          <boxGeometry args={[9.2, 0.14, 2.8]} />
        </mesh>

        {/* True arch-cut sandstone facade wall matching large_castle_door opening */}
        <mesh
          geometry={materials.archedFacadeGeo}
          position={[0, 0, -0.08]}
          receiveShadow
          castShadow
          material={materials.stoneMat}
        />

        {/* Portico entablature & classical brass cornice */}
        <mesh position={[0, 6.22, 2.15]} castShadow receiveShadow material={materials.stoneMat}>
          <boxGeometry args={[13.2, 0.72, 4.5]} />
        </mesh>
        <mesh position={[0, 6.68, 2.2]} castShadow material={materials.brassMat}>
          <boxGeometry args={[13.45, 0.14, 4.7]} />
        </mesh>

        {/* 4 monumental exterior fluted limestone portico columns */}
        <FlutedPillar position={[-4.95, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
        <FlutedPillar position={[-2.65, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
        <FlutedPillar position={[2.65, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
        <FlutedPillar position={[4.95, 0.04, 3.8]} height={5.82} radius={0.39} material={materials.stoneColMat} accentMaterial={materials.brassMat} />
      </group>

      {/* ============ INTERIOR SUNLIT MARBLE ATRIUM (z: 0 .. -12) ============ */}
      <group name="interior-marble-atrium">
        {/* Monumental veined marble floor with clearcoat reflections */}
        <mesh
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, 0, -5.8]}
          receiveShadow
          material={materials.marbleFloorMat}
        >
          <planeGeometry args={[11.6, 12.6]} />
        </mesh>

        {/* Subtle brass inlay border frame on marble floor */}
        <mesh position={[-2.05, 0.008, -5.6]} material={materials.brassMat}>
          <boxGeometry args={[0.055, 0.012, 9.6]} />
        </mesh>
        <mesh position={[2.05, 0.008, -5.6]} material={materials.brassMat}>
          <boxGeometry args={[0.055, 0.012, 9.6]} />
        </mesh>

        {/* Velvety dark walnut paneled interior walls (stopped cleanly behind facade) */}
        <mesh position={[-5.45, 3.25, -5.88]} receiveShadow material={materials.panelWallMat}>
          <boxGeometry args={[0.42, 6.5, 11.65]} />
        </mesh>
        <mesh position={[5.45, 3.25, -5.88]} receiveShadow material={materials.panelWallMat}>
          <boxGeometry args={[0.42, 6.5, 11.65]} />
        </mesh>
        <mesh position={[0, 3.25, -11.7]} receiveShadow material={materials.panelWallMat}>
          <boxGeometry args={[11.4, 6.5, 0.48]} />
        </mesh>

        {/* Coffered dark walnut ceiling & transverse beams */}
        <mesh position={[0, 6.45, -5.8]} material={materials.ceilingMat}>
          <boxGeometry args={[11.6, 0.35, 12.6]} />
        </mesh>
        {[-2.4, -5.6, -8.8, -11.0].map((bz) => (
          <mesh key={bz} position={[0, 6.18, bz]} castShadow material={materials.walnutMat}>
            <boxGeometry args={[11.2, 0.38, 0.44]} />
          </mesh>
        ))}

        {/* Interior brass cornice trim */}
        <mesh position={[-5.18, 5.95, -5.8]} material={materials.brassMat}>
          <boxGeometry args={[0.12, 0.08, 12.2]} />
        </mesh>
        <mesh position={[5.18, 5.95, -5.8]} material={materials.brassMat}>
          <boxGeometry args={[0.12, 0.08, 12.2]} />
        </mesh>

        {/* 4 interior fluted dark walnut columns tucked cleanly to bay edges (zero window occlusion) */}
        <FlutedPillar position={[-4.55, 0, -6.35]} height={6.05} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />
        <FlutedPillar position={[4.55, 0, -6.35]} height={6.05} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />
        <FlutedPillar position={[-4.65, 0, -10.9]} height={6.05} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />
        <FlutedPillar position={[4.65, 0, -10.9]} height={6.05} radius={0.28} material={materials.walnutMat} accentMaterial={materials.brassMat} />

        {/* Tall sunlit arched windows proud of the walls + visible god rays & floor sun pools */}
        <ArchedWindow
          position={[5.18, 0.85, -8.35]}
          rotationY={-Math.PI / 2}
          width={2.6}
          height={4.75}
          frameMaterial={materials.walnutMat}
          reducedMotion={reducedMotion}
          showRays
          rayIntensity={0.26}
          rayLength={8.4}
          rayTiltX={-Math.PI * 0.37}
          showFloorPool
        />
        <ArchedWindow
          position={[-2.95, 0.92, -11.42]}
          rotationY={0}
          width={2.25}
          height={4.4}
          frameMaterial={materials.walnutMat}
          reducedMotion={reducedMotion}
          showRays
          rayIntensity={0.18}
          rayLength={7.2}
          rayTiltX={-Math.PI * 0.37}
          showFloorPool
        />
        <ArchedWindow
          position={[2.95, 0.92, -11.42]}
          rotationY={0}
          width={2.25}
          height={4.4}
          frameMaterial={materials.walnutMat}
          reducedMotion={reducedMotion}
          showRays
          rayIntensity={0.18}
          rayLength={7.2}
          rayTiltX={-Math.PI * 0.37}
          showFloorPool
        />
      </group>

      {/* Subtle warm floating dust motes catching sunlight shafts */}
      <Sparkles
        count={isMobile ? 28 : 95}
        speed={reducedMotion ? 0 : 0.14}
        opacity={0.55}
        color="#ffe5b4"
        size={isMobile ? 1.4 : 1.9}
        scale={[8.0, 4.4, 8.6]}
        position={[0.4, 2.8, -6.2]}
        noise={0.38}
      />

      {/* Verified CC0 Poly Haven glTF architectural furniture & props */}
      <Suspense fallback={null}>
        <LibraryAssets progressRef={currentProgressRef} />
      </Suspense>

      {/* Three detailed hardcover volumes emerging from shelves & floating */}
      <HeroEmergingBooks
        progressRef={currentProgressRef}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
