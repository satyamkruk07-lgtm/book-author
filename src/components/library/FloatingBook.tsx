"use client";

import { useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { libraryScrollState } from "./library-data";
import {
  createBookCoverTexture,
  createPageEdgeTexture,
  type BookCoverTextureSpec,
} from "./library-textures";

export type FloatingBookProps = {
  position: readonly [number, number, number];
  rotationY?: number;
  scale?: number;
  floatOffset?: number;
  selected?: boolean;
  cover: BookCoverTextureSpec;
  onSelect?: () => void;
};

/**
 * Multi-part realistic 3D hardcover book:
 * cloth front & back boards, curved spine with antique-gold raised bands,
 * recessed striated ivory page block, and procedural CanvasTexture cover plate.
 */
export function FloatingBook({
  position,
  rotationY = 0,
  scale = 1,
  floatOffset = 0,
  selected = false,
  cover,
  onSelect,
}: FloatingBookProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  const W = 1.05;
  const H = 1.54;
  const D = 0.2;

  const resources = useMemo(() => {
    const coverTex = createBookCoverTexture(cover);
    const pageTex = createPageEdgeTexture();

    const frontMat = new THREE.MeshStandardMaterial({
      map: coverTex,
      roughness: 0.52,
      metalness: 0.14,
    });
    const clothMat = new THREE.MeshStandardMaterial({
      color: cover.cloth,
      roughness: 0.65,
      metalness: 0.08,
    });
    const pageMat = new THREE.MeshStandardMaterial({
      map: pageTex,
      color: "#eee2cc",
      roughness: 0.88,
      metalness: 0.02,
    });
    const foilMat = new THREE.MeshStandardMaterial({
      color: cover.foil,
      roughness: 0.28,
      metalness: 0.86,
      emissive: selected ? cover.foil : "#000000",
      emissiveIntensity: selected ? 0.35 : 0,
    });

    return { coverTex, pageTex, frontMat, clothMat, pageMat, foilMat };
  }, [cover, selected]);

  useEffect(() => {
    return () => {
      resources.coverTex.dispose();
      resources.pageTex.dispose();
      resources.frontMat.dispose();
      resources.clothMat.dispose();
      resources.pageMat.dispose();
      resources.foilMat.dispose();
    };
  }, [resources]);

  useEffect(() => {
    if (!hovered) return;
    document.body.style.cursor = "pointer";
    return () => {
      document.body.style.cursor = "";
    };
  }, [hovered]);

  useFrame((state, rawDelta) => {
    const g = groupRef.current;
    if (!g) return;
    const delta = Math.min(rawDelta, 0.05);
    const reduced = libraryScrollState.reducedMotion;
    const t = state.clock.elapsedTime;

    const bob = reduced ? 0 : Math.sin(t * 0.95 + floatOffset) * 0.09;
    const swayY = reduced ? 0 : Math.sin(t * 0.55 + floatOffset * 1.4) * 0.07;
    const lift = hovered || selected ? 0.22 : 0;

    const targetY = position[1] + bob + lift;
    const targetZ = position[2] + (selected ? 0.55 : hovered ? 0.26 : 0);
    const targetScale = scale * (selected ? 1.12 : hovered ? 1.06 : 1);

    g.position.y = THREE.MathUtils.damp(g.position.y, targetY, 6, delta);
    g.position.z = THREE.MathUtils.damp(g.position.z, targetZ, 6, delta);
    g.rotation.y = THREE.MathUtils.damp(
      g.rotation.y,
      rotationY + (selected ? 0 : swayY) + (hovered ? 0.14 : 0),
      5.5,
      delta,
    );
    g.rotation.x = THREE.MathUtils.damp(
      g.rotation.x,
      hovered || selected ? -0.05 : 0.02,
      5.5,
      delta,
    );
    const s = THREE.MathUtils.damp(g.scale.x, targetScale, 6, delta);
    g.scale.setScalar(s);
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    if (!onSelect) return;
    event.stopPropagation();
    onSelect();
  };

  return (
    <group
      ref={groupRef}
      position={[position[0], position[1], position[2]]}
      rotation={[0.02, rotationY, 0]}
      scale={scale}
      onClick={handleClick}
      onPointerOver={(event) => {
        if (!onSelect) return;
        event.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Front cloth board with procedural gilded cover */}
      <mesh
        position={[0, 0, D / 2]}
        castShadow
        receiveShadow
        material={[
          resources.clothMat,
          resources.clothMat,
          resources.clothMat,
          resources.clothMat,
          resources.frontMat,
          resources.clothMat,
        ]}
      >
        <boxGeometry args={[W, H, 0.026]} />
      </mesh>

      {/* Back cloth board */}
      <mesh
        position={[0, 0, -D / 2]}
        castShadow
        receiveShadow
        material={resources.clothMat}
      >
        <boxGeometry args={[W, H, 0.026]} />
      </mesh>

      {/* Recessed striated ivory page block */}
      <mesh position={[0.015, 0, 0]} material={resources.pageMat}>
        <boxGeometry args={[W - 0.05, H - 0.055, D - 0.032]} />
      </mesh>

      {/* Rounded spine wrap */}
      <mesh position={[-W / 2 + 0.012, 0, 0]} material={resources.clothMat}>
        <boxGeometry args={[0.032, H, D + 0.02]} />
      </mesh>

      {/* Raised antique-gold spine bands */}
      {[-0.48, -0.18, 0.18, 0.48].map((by) => (
        <mesh
          key={by}
          position={[-W / 2 - 0.004, by, 0]}
          material={resources.foilMat}
        >
          <boxGeometry args={[0.012, 0.032, D + 0.024]} />
        </mesh>
      ))}
    </group>
  );
}
