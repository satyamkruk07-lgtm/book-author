"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import type * as THREE from "three";
import { libraryScrollState } from "./library-data";

type LibraryLightingProps = {
  isMobile: boolean;
};

/**
 * Zero-download procedural HDRI environment using Drei <Lightformer>s plus
 * warm architectural key/accent lights subtly modulated by scroll progress.
 */
export function LibraryLighting({ isMobile }: LibraryLightingProps) {
  const rotundaLightRef = useRef<THREE.PointLight>(null);
  const researchLightRef = useRef<THREE.PointLight>(null);

  useFrame(() => {
    const p = libraryScrollState.currentProgress;

    if (researchLightRef.current) {
      const researchBoost = Math.max(0, 1 - Math.abs(p - 0.5) / 0.35);
      researchLightRef.current.intensity = 18 + researchBoost * 24;
    }
    if (rotundaLightRef.current) {
      const rotundaBoost = Math.max(0, (p - 0.56) / 0.44);
      rotundaLightRef.current.intensity = 22 + rotundaBoost * 38;
    }
  });

  return (
    <>
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#f5dfbe"
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[12, 24, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#d4ba89"
          position={[-8, 3, -18]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[24, 6, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#c89e66"
          position={[8, 3, -18]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[24, 6, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#f7e5c5"
          position={[0, 7, -48]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={8}
        />
      </Environment>

      <ambientLight intensity={0.28} color="#ebd8bc" />
      <hemisphereLight args={["#eed8b6", "#2a1d14", 0.55]} />

      {/* Warm axial entrance key light (single shadow caster on desktop) */}
      <directionalLight
        position={[4.5, 9.5, 8]}
        intensity={1.65}
        color="#f6dec0"
        castShadow={!isMobile}
        shadow-mapSize={isMobile ? [512, 512] : [1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={34}
        shadow-camera-left={-9}
        shadow-camera-right={9}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0005}
      />

      {/* Zone 01 pendant warm glow */}
      <pointLight
        position={[0, 6.2, -1]}
        intensity={26}
        distance={20}
        decay={1.8}
        color="#f2c98d"
      />

      {/* Zone 02 research gallery warm fill */}
      <pointLight
        ref={researchLightRef}
        position={[0, 5.8, -24]}
        intensity={22}
        distance={28}
        decay={1.7}
        color="#ebd0a1"
      />

      {/* Zone 03 rotunda showcase crown light */}
      <pointLight
        ref={rotundaLightRef}
        position={[0, 6.4, -49]}
        intensity={32}
        distance={26}
        decay={1.55}
        color="#f7dcb0"
      />

      {/* Subtle warm rim from behind floating gallery volumes */}
      <pointLight
        position={[0, 2.8, -54.5]}
        intensity={18}
        distance={14}
        decay={1.8}
        color="#c89352"
      />
    </>
  );
}
