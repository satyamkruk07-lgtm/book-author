"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import {
  createBookCoverTexture,
  createPageEdgeTexture,
  type BookCoverTextureSpec,
} from "../library/library-textures";

export type EmergingBookSpec = {
  id: string;
  shelfPos: readonly [number, number, number];
  floatPos: readonly [number, number, number];
  rotY: number;
  rotZ: number;
  cover: BookCoverTextureSpec;
  phase: number;
};

export const EMERGING_ENTRANCE_BOOKS: readonly EmergingBookSpec[] = [
  {
    id: "entrance-vol-01",
    shelfPos: [-3.95, 2.05, -5.0],
    floatPos: [-1.42, 2.24, -5.65],
    rotY: 0.42,
    rotZ: 0.025,
    phase: 0.2,
    cover: {
      volumeLabel: "Preview · I",
      title: "Foundations of Knowledge",
      subtitle: "Illustrative Volume",
      discipline: "Philosophy & Method",
      cloth: "#24303c",
      clothDeep: "#141b22",
      foil: "#e2cfa6",
      muted: "#b5bcc2",
      motif: "compass",
    },
  },
  {
    id: "entrance-vol-02",
    shelfPos: [-0.15, 2.45, -9.2],
    floatPos: [0.0, 2.42, -5.25],
    rotY: -0.14,
    rotZ: 0.0,
    phase: 1.7,
    cover: {
      volumeLabel: "Preview · II",
      title: "Archival Scholarship",
      subtitle: "Illustrative Centerpiece",
      discipline: "Humanities & Inquiry",
      cloth: "#542a20",
      clothDeep: "#301711",
      foil: "#f0e1c4",
      muted: "#d8bfa0",
      motif: "arch",
    },
  },
  {
    id: "entrance-vol-03",
    shelfPos: [3.95, 2.05, -5.0],
    floatPos: [1.42, 2.24, -5.65],
    rotY: -0.42,
    rotZ: -0.025,
    phase: 3.1,
    cover: {
      volumeLabel: "Preview · III",
      title: "Applied Innovation",
      subtitle: "Illustrative Volume",
      discipline: "Science & Engineering",
      cloth: "#26362c",
      clothDeep: "#152019",
      foil: "#e6d5b2",
      muted: "#b1bcaf",
      motif: "meridian",
    },
  },
];

function DetailedHardcover({
  spec,
  progressRef,
  reducedMotion,
}: {
  spec: EmergingBookSpec;
  progressRef: React.RefObject<number>;
  reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const W = 0.58;
  const H = 0.86;
  const D = 0.125;

  const res = useMemo(() => {
    const coverTex = createBookCoverTexture(spec.cover);
    const pageTex = createPageEdgeTexture();

    const boardGeo = new RoundedBoxGeometry(W, H, 0.018, 3, 0.006);
    const spineGeo = new RoundedBoxGeometry(0.028, H + 0.002, D + 0.014, 3, 0.011);
    const pageGeo = new THREE.BoxGeometry(W - 0.036, H - 0.038, D - 0.02);

    const coverFrontMat = new THREE.MeshStandardMaterial({
      map: coverTex,
      roughness: 0.56,
      metalness: 0.14,
      envMapIntensity: 0.72,
    });
    const clothMat = new THREE.MeshStandardMaterial({
      color: spec.cover.cloth,
      roughness: 0.68,
      metalness: 0.08,
    });
    const pageMat = new THREE.MeshStandardMaterial({
      map: pageTex,
      color: "#f0e4cd",
      roughness: 0.84,
      metalness: 0.02,
    });
    const giltMat = new THREE.MeshStandardMaterial({
      color: "#d4ba89",
      roughness: 0.28,
      metalness: 0.88,
    });

    return {
      coverTex,
      pageTex,
      boardGeo,
      spineGeo,
      pageGeo,
      coverFrontMat,
      clothMat,
      pageMat,
      giltMat,
    };
  }, [spec.cover]);

  useEffect(() => {
    return () => {
      res.coverTex.dispose();
      res.pageTex.dispose();
      res.boardGeo.dispose();
      res.spineGeo.dispose();
      res.pageGeo.dispose();
      res.coverFrontMat.dispose();
      res.clothMat.dispose();
      res.pageMat.dispose();
      res.giltMat.dispose();
    };
  }, [res]);

  useFrame((state, rawDelta) => {
    const g = groupRef.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 0.05);
    const p = progressRef.current ?? 0;

    // Smoothly emerge from shelves between scroll progress 0.42 -> 0.86
    const rawE = THREE.MathUtils.clamp((p - 0.42) / 0.44, 0, 1);
    const emerge = rawE * rawE * (3 - 2 * rawE);

    const t = state.clock.elapsedTime;
    const bob = reducedMotion ? 0 : Math.sin(t * 0.92 + spec.phase) * 0.055 * emerge;
    const sway = reducedMotion ? 0 : Math.sin(t * 0.55 + spec.phase) * 0.065 * emerge;

    const tx = THREE.MathUtils.lerp(spec.shelfPos[0], spec.floatPos[0], emerge);
    const ty = THREE.MathUtils.lerp(spec.shelfPos[1], spec.floatPos[1], emerge) + bob;
    const tz = THREE.MathUtils.lerp(spec.shelfPos[2], spec.floatPos[2], emerge);
    const rotY = THREE.MathUtils.lerp(spec.rotY * 2.0, spec.rotY, emerge) + sway;
    const rotZ = spec.rotZ * emerge;

    if (reducedMotion) {
      g.position.set(tx, ty, tz);
      g.rotation.set(-0.05 * emerge, rotY, rotZ);
    } else {
      g.position.x = THREE.MathUtils.damp(g.position.x, tx, 4.5, delta);
      g.position.y = THREE.MathUtils.damp(g.position.y, ty, 4.5, delta);
      g.position.z = THREE.MathUtils.damp(g.position.z, tz, 4.5, delta);
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, rotY, 4.5, delta);
      g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -0.05 * emerge, 4.5, delta);
      g.rotation.z = THREE.MathUtils.damp(g.rotation.z, rotZ, 4.5, delta);
    }
  });

  return (
    <group ref={groupRef} position={[spec.shelfPos[0], spec.shelfPos[1], spec.shelfPos[2]]}>
      {/* Front chamfered cloth board + cover artwork */}
      <mesh position={[0, 0, D / 2]} geometry={res.boardGeo} material={res.clothMat} castShadow receiveShadow />
      <mesh position={[0.004, 0, D / 2 + 0.01]} material={res.coverFrontMat}>
        <planeGeometry args={[W - 0.016, H - 0.016]} />
      </mesh>
      {/* Back chamfered cloth board */}
      <mesh position={[0, 0, -D / 2]} geometry={res.boardGeo} material={res.clothMat} castShadow receiveShadow />
      {/* Recessed striated ivory pages */}
      <mesh position={[0.01, 0, 0]} geometry={res.pageGeo} material={res.pageMat} />
      {/* Gilded top page edge */}
      <mesh position={[0.01, (H - 0.038) / 2 + 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]} material={res.giltMat}>
        <planeGeometry args={[W - 0.04, D - 0.022]} />
      </mesh>
      {/* Rounded cloth spine */}
      <mesh position={[-W / 2 + 0.008, 0, 0]} geometry={res.spineGeo} material={res.clothMat} castShadow />
      {/* Flush gilt raised spine bands */}
      {[-0.27, -0.09, 0.09, 0.27].map((by) => (
        <mesh key={by} position={[-W / 2 + 0.004, by, 0]} material={res.giltMat}>
          <boxGeometry args={[0.032, 0.016, D + 0.015]} />
        </mesh>
      ))}
    </group>
  );
}

export function HeroEmergingBooks({
  progressRef,
  reducedMotion,
}: {
  progressRef: React.RefObject<number>;
  reducedMotion: boolean;
}) {
  return (
    <group name="hero-emerging-books">
      {EMERGING_ENTRANCE_BOOKS.map((spec) => (
        <DetailedHardcover
          key={spec.id}
          spec={spec}
          progressRef={progressRef}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}
