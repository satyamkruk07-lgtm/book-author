"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { LibraryArchitecture } from "./LibraryArchitecture";
import { LibraryCamera } from "./LibraryCamera";
import {
  libraryScrollState,
  type LibraryBookVolume,
  type LibrarySubject,
} from "./library-data";
import { LibraryLighting } from "./LibraryLighting";
import { LibraryParticles } from "./LibraryParticles";
import { LibraryShelves } from "./LibraryShelves";
import { LibraryZoneManager } from "./LibraryZoneManager";

export type LibraryCanvasProps = {
  isMobile: boolean;
  isPageVisible: boolean;
  selectedVolumeId: string | null;
  selectedSubjectId: string | null;
  onSelectVolume: (volume: LibraryBookVolume) => void;
  onSelectSubject: (subject: LibrarySubject) => void;
  onContextLost: () => void;
  onContextRestored: () => void;
  onClearSelection: () => void;
};

/**
 * The ONE persistent React Three Fiber <Canvas> driving the entire connected
 * 3D Academic Library World across Zones 01, 02, and 03.
 */
export function LibraryCanvas({
  isMobile,
  isPageVisible,
  selectedVolumeId,
  selectedSubjectId,
  onSelectVolume,
  onSelectSubject,
  onContextLost,
  onContextRestored,
  onClearSelection,
}: LibraryCanvasProps) {
  const cleanupRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = null;
    };
  }, []);

  // Keep shared mutable refs in sync for R3F useFrame readers
  useEffect(() => {
    libraryScrollState.selectedVolumeId = selectedVolumeId;
  }, [selectedVolumeId]);

  useEffect(() => {
    libraryScrollState.selectedSubjectId = selectedSubjectId;
  }, [selectedSubjectId]);

  return (
    <Canvas
      shadows={!isMobile ? "percentage" : false}
      dpr={isMobile ? [1, 1.35] : [1, 2]}
      frameloop={isPageVisible ? "always" : "never"}
      camera={{ position: [0, 3.05, 10.6], fov: isMobile ? 58 : 44, near: 0.2, far: 90 }}
      gl={{
        antialias: !isMobile,
        powerPreference: "high-performance",
        alpha: false,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onPointerMissed={onClearSelection}
      onCreated={({ gl }) => {
        const canvas = gl.domElement;
        const handleLost = (event: Event) => {
          event.preventDefault();
          onContextLost();
        };
        const handleRestored = () => {
          onContextRestored();
        };
        canvas.addEventListener("webglcontextlost", handleLost);
        canvas.addEventListener("webglcontextrestored", handleRestored);
        cleanupRef.current?.();
        cleanupRef.current = () => {
          canvas.removeEventListener("webglcontextlost", handleLost);
          canvas.removeEventListener("webglcontextrestored", handleRestored);
        };
      }}
      style={{ width: "100%", height: "100%", display: "block" }}
    >
      <color attach="background" args={["#15100c"]} />
      <fog attach="fog" args={["#1a140f", 20, 72]} />

      <LibraryCamera isMobile={isMobile} />
      <LibraryLighting isMobile={isMobile} />
      <LibraryArchitecture />
      <LibraryShelves isMobile={isMobile} />
      <LibraryParticles isMobile={isMobile} />
      <LibraryZoneManager
        selectedVolumeId={selectedVolumeId}
        selectedSubjectId={selectedSubjectId}
        onSelectVolume={onSelectVolume}
        onSelectSubject={onSelectSubject}
      />
    </Canvas>
  );
}
