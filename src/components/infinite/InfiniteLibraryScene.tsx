"use client";

import { Environment, Sparkles } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  INFINITE_CAM_LOOK,
  INFINITE_CAM_POS,
  worldScrollState,
} from "@/src/lib/infinite-library/world-config";
import { useInfiniteMaterials } from "./useInfiniteMaterials";
import { ChapterGalleryZone } from "./zones/ChapterGalleryZone";
import { EditorialFloorZone } from "./zones/EditorialFloorZone";
import { EntranceZone } from "./zones/EntranceZone";
import { EthicsArchiveZone } from "./zones/EthicsArchiveZone";
import { FloatingBookGalleryZone } from "./zones/FloatingBookGalleryZone";
import { GrandAtriumZone } from "./zones/GrandAtriumZone";
import { ManuscriptStudioZone } from "./zones/ManuscriptStudioZone";
import { PublishingChambersZone } from "./zones/PublishingChambersZone";
import { ReadingLoungeZone } from "./zones/ReadingLoungeZone";
import { ResearchWingsZone } from "./zones/ResearchWingsZone";

export type InfiniteLibrarySceneProps = {
  targetProgressRef: React.RefObject<number>;
  currentProgressRef: React.RefObject<number>;
  activeZoneIndex: number;
  activeChamberIndex: number;
  selectedWingId: string | null;
  selectedVolumeId: string | null;
  volumeSpinAngle: number;
  onSelectWing: (id: string) => void;
  onSelectVolume: (id: string) => void;
  reducedMotion: boolean;
  isMobile: boolean;
};

/**
 * ONE persistent React Three Fiber scene uniting all 10 interconnected
 * architectural zones along a continuous Catmull-Rom camera trajectory.
 */
export function InfiniteLibraryScene({
  targetProgressRef,
  currentProgressRef,
  activeZoneIndex,
  activeChamberIndex,
  selectedWingId,
  selectedVolumeId,
  volumeSpinAngle,
  onSelectWing,
  onSelectVolume,
  reducedMotion,
  isMobile,
}: InfiniteLibrarySceneProps) {
  const materials = useInfiniteMaterials();

  const curves = useMemo(
    () => ({
      pos: new THREE.CatmullRomCurve3(
        INFINITE_CAM_POS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        false,
        "catmullrom",
        0.42,
      ),
      look: new THREE.CatmullRomCurve3(
        INFINITE_CAM_LOOK.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
        false,
        "catmullrom",
        0.42,
      ),
    }),
    [],
  );

  const tmpPos = useRef(new THREE.Vector3());
  const tmpLook = useRef(new THREE.Vector3());
  const smoothLook = useRef(new THREE.Vector3(0, 2.65, 0));
  const initialized = useRef(false);

  // Continuous zero-re-render camera & pointer parallax interpolation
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
        3.1,
        delta,
      );
    }
    worldScrollState.currentProgress = currentProgressRef.current ?? 0;

    const t = THREE.MathUtils.clamp(worldScrollState.currentProgress, 0, 1);
    curves.pos.getPointAt(t, tmpPos.current);
    curves.look.getPointAt(t, tmpLook.current);

    if (!reducedMotion && !isMobile) {
      tmpPos.current.x += worldScrollState.pointerX * 0.24;
      tmpPos.current.y += worldScrollState.pointerY * -0.09;
      tmpLook.current.x += worldScrollState.pointerX * 0.34;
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

  // Visibility windowing: always keep current zone + neighboring chambers visible
  // so distant sightlines stay continuous while skipping off-screen GPU work.
  const showZone = (zoneIdx: number, radius = 2) => Math.abs(activeZoneIndex - zoneIdx) <= radius;

  return (
    <>
      <color attach="background" args={["#1c1611"]} />
      <fog attach="fog" args={["#2a2016", 24, 68]} />

      {/* Local CC0 Poly Haven Reading Room HDRI for physically accurate IBL */}
      <Environment
        files="/assets/library-opt/hdri/reading_room_1k.hdr"
        environmentIntensity={0.78}
      />

      {/* Global warm architectural ambient fill */}
      <hemisphereLight args={["#fff2d6", "#463322", 0.62]} />

      {/* Single primary afternoon sunlight shadow caster */}
      <directionalLight
        position={[11, 12.5, 9.0]}
        intensity={2.95}
        color="#ffe5ba"
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={44}
        shadow-camera-left={-14}
        shadow-camera-right={14}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* Cool sky counter-fill for exterior portico limestone */}
      <directionalLight position={[-8, 6, 14]} intensity={0.85} color="#e6eef8" />

      {/* Subtle warm atmospheric dust motes drifting across the entrance/atrium */}
      <Sparkles
        count={isMobile ? 28 : 90}
        speed={reducedMotion ? 0 : 0.14}
        opacity={0.46}
        color="#ffe5b4"
        size={isMobile ? 1.3 : 1.8}
        scale={[14, 10, 48]}
        position={[0, 4.5, -26]}
        noise={0.35}
      />

      <Suspense fallback={null}>
        <group visible={showZone(0, 2)}>
          <EntranceZone
            materials={materials}
            progressRef={currentProgressRef}
            reducedMotion={reducedMotion}
          />
        </group>

        <group visible={showZone(1, 2)}>
          <GrandAtriumZone materials={materials} />
        </group>

        <group visible={showZone(2, 2)}>
          <ResearchWingsZone
            materials={materials}
            selectedWingId={selectedWingId}
            onSelectWing={onSelectWing}
            reducedMotion={reducedMotion}
          />
        </group>

        <group visible={showZone(3, 2)}>
          <FloatingBookGalleryZone
            materials={materials}
            progressRef={currentProgressRef}
            selectedVolumeId={selectedVolumeId}
            volumeSpinAngle={volumeSpinAngle}
            onSelectVolume={onSelectVolume}
            reducedMotion={reducedMotion}
          />
        </group>

        <group visible={showZone(4, 2)}>
          <EditorialFloorZone materials={materials} />
        </group>

        <group visible={showZone(5, 2)}>
          <PublishingChambersZone
            materials={materials}
            activeChamberIndex={activeChamberIndex}
          />
        </group>

        <group visible={showZone(6, 2)}>
          <ManuscriptStudioZone
            materials={materials}
            reducedMotion={reducedMotion}
          />
        </group>

        <group visible={showZone(7, 2)}>
          <ChapterGalleryZone materials={materials} />
        </group>

        <group visible={showZone(8, 2)}>
          <EthicsArchiveZone materials={materials} />
        </group>

        <group visible={showZone(9, 2)}>
          <ReadingLoungeZone
            materials={materials}
            reducedMotion={reducedMotion}
          />
        </group>
      </Suspense>
    </>
  );
}
