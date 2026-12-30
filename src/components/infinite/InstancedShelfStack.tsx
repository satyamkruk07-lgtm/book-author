"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

const BOOK_PALETTE = [
  "#263340",
  "#4c2920",
  "#2a3b31",
  "#3d2d20",
  "#1f2736",
  "#5a3428",
  "#373f2c",
  "#2f2b38",
  "#4a3b2a",
  "#283c3c",
] as const;

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type InstancedShelfUnit = {
  position: readonly [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  rows?: number;
  depth?: number;
};

/**
 * Renders arbitrarily many floor-to-ceiling walnut bookshelves filled with
 * realistic cloth-bound academic volumes + antique-gold spine bands in just
 * TWO GPU draw calls for all books across a entire wing or atrium.
 */
export function InstancedShelfStack({
  units,
  walnutMaterial,
  brassMaterial,
  seed = 1042,
}: {
  units: readonly InstancedShelfUnit[];
  walnutMaterial: THREE.Material;
  brassMaterial: THREE.Material;
  seed?: number;
}) {
  const booksMeshRef = useRef<THREE.InstancedMesh>(null);
  const bandsMeshRef = useRef<THREE.InstancedMesh>(null);

  const layout = useMemo(() => {
    const rand = mulberry32(seed);
    const bodyMatrices: THREE.Matrix4[] = [];
    const bandMatrices: THREE.Matrix4[] = [];
    const colors: THREE.Color[] = [];

    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const pos = new THREE.Vector3();
    const scl = new THREE.Vector3();
    const yAxis = new THREE.Vector3(0, 1, 0);
    const zAxis = new THREE.Vector3(0, 0, 1);
    const qUnit = new THREE.Quaternion();
    const qLean = new THREE.Quaternion();
    const localPos = new THREE.Vector3();

    units.forEach((unit) => {
      const w = unit.width ?? 3.2;
      const h = unit.height ?? 5.2;
      const rows = unit.rows ?? 8;
      const depth = unit.depth ?? 0.44;
      const rotY = unit.rotationY ?? 0;

      qUnit.setFromAxisAngle(yAxis, rotY);
      const rowStep = (h - 0.52) / rows;

      for (let r = 0; r < rows; r++) {
        const shelfTopY = 0.28 + r * rowStep + 0.04;
        let xCursor = -w / 2 + 0.14;
        const xMax = w / 2 - 0.14;

        while (xCursor < xMax - 0.06) {
          // Occasional breathing gap or leaning pair
          if (rand() < 0.08) {
            xCursor += 0.09 + rand() * 0.12;
            continue;
          }
          const thick = 0.038 + rand() * 0.034;
          const bh = Math.min(rowStep - 0.08, 0.24 + rand() * (rowStep * 0.48));
          const bd = depth * (0.64 + rand() * 0.22);
          const lean = rand() < 0.07 ? (rand() < 0.5 ? -0.14 : 0.14) : 0;

          localPos.set(xCursor + thick / 2, shelfTopY + bh / 2, (depth - bd) * 0.28);
          localPos.applyQuaternion(qUnit);
          pos.set(
            unit.position[0] + localPos.x,
            unit.position[1] + localPos.y,
            unit.position[2] + localPos.z,
          );
          qLean.setFromAxisAngle(zAxis, lean);
          q.copy(qUnit).multiply(qLean);
          scl.set(thick, bh, bd);
          m.compose(pos, q, scl);
          bodyMatrices.push(m.clone());

          // Matching antique-gold spine band on front edge of volume
          const bandLocal = new THREE.Vector3(
            xCursor + thick / 2,
            shelfTopY + bh * 0.68,
            (depth - bd) * 0.28 + bd / 2 + 0.002,
          );
          bandLocal.applyQuaternion(qUnit);
          pos.set(
            unit.position[0] + bandLocal.x,
            unit.position[1] + bandLocal.y,
            unit.position[2] + bandLocal.z,
          );
          scl.set(thick * 0.92, Math.max(0.012, bh * 0.07), 0.008);
          m.compose(pos, q, scl);
          bandMatrices.push(m.clone());

          const hex = BOOK_PALETTE[Math.floor(rand() * BOOK_PALETTE.length)];
          const c = new THREE.Color(hex);
          c.offsetHSL((rand() - 0.5) * 0.02, (rand() - 0.5) * 0.06, (rand() - 0.5) * 0.06);
          colors.push(c);

          xCursor += thick + 0.004 + (lean !== 0 ? 0.03 : 0);
        }
      }
    });

    const bookGeo = new THREE.BoxGeometry(1, 1, 1);
    const bandGeo = new THREE.BoxGeometry(1, 1, 1);
    const bookMat = new THREE.MeshStandardMaterial({
      color: "#ffffff",
      roughness: 0.72,
      metalness: 0.06,
      envMapIntensity: 0.55,
    });
    const bandMat = new THREE.MeshStandardMaterial({
      color: "#d4b57c",
      roughness: 0.3,
      metalness: 0.86,
    });

    return { bodyMatrices, bandMatrices, colors, bookGeo, bandGeo, bookMat, bandMat };
  }, [seed, units]);

  useEffect(() => {
    const bm = booksMeshRef.current;
    const gm = bandsMeshRef.current;
    if (bm) {
      layout.bodyMatrices.forEach((mat, i) => {
        bm.setMatrixAt(i, mat);
        bm.setColorAt(i, layout.colors[i]);
      });
      bm.instanceMatrix.needsUpdate = true;
      if (bm.instanceColor) bm.instanceColor.needsUpdate = true;
    }
    if (gm) {
      layout.bandMatrices.forEach((mat, i) => {
        gm.setMatrixAt(i, mat);
      });
      gm.instanceMatrix.needsUpdate = true;
    }
  }, [layout]);

  useEffect(() => {
    return () => {
      layout.bookGeo.dispose();
      layout.bandGeo.dispose();
      layout.bookMat.dispose();
      layout.bandMat.dispose();
    };
  }, [layout]);

  return (
    <group name="instanced-shelf-stack">
      {/* Carved walnut shelf carcasses & crown moldings */}
      {units.map((unit, idx) => {
        const w = unit.width ?? 3.2;
        const h = unit.height ?? 5.2;
        const rows = unit.rows ?? 8;
        const depth = unit.depth ?? 0.44;
        const rowStep = (h - 0.52) / rows;
        return (
          <group
            key={idx}
            position={[unit.position[0], unit.position[1], unit.position[2]]}
            rotation={[0, unit.rotationY ?? 0, 0]}
          >
            {/* Backboard */}
            <mesh position={[0, h / 2, -depth / 2 + 0.02]} material={walnutMaterial} receiveShadow>
              <boxGeometry args={[w, h, 0.04]} />
            </mesh>
            {/* Side stiles */}
            <mesh position={[-w / 2 + 0.06, h / 2, 0]} material={walnutMaterial} castShadow receiveShadow>
              <boxGeometry args={[0.12, h, depth]} />
            </mesh>
            <mesh position={[w / 2 - 0.06, h / 2, 0]} material={walnutMaterial} castShadow receiveShadow>
              <boxGeometry args={[0.12, h, depth]} />
            </mesh>
            {/* Base plinth & brass kickplate */}
            <mesh position={[0, 0.14, 0.03]} material={walnutMaterial} receiveShadow>
              <boxGeometry args={[w + 0.08, 0.28, depth + 0.06]} />
            </mesh>
            <mesh position={[0, 0.04, depth / 2 + 0.065]} material={brassMaterial}>
              <boxGeometry args={[w + 0.04, 0.06, 0.015]} />
            </mesh>
            {/* Crown cornice */}
            <mesh position={[0, h - 0.12, 0.06]} material={walnutMaterial} castShadow>
              <boxGeometry args={[w + 0.16, 0.24, depth + 0.14]} />
            </mesh>
            <mesh position={[0, h - 0.01, depth / 2 + 0.12]} material={brassMaterial}>
              <boxGeometry args={[w + 0.18, 0.045, 0.04]} />
            </mesh>
            {/* Horizontal shelves */}
            {Array.from({ length: rows }).map((_, r) => (
              <mesh key={r} position={[0, 0.28 + r * rowStep, 0]} material={walnutMaterial} receiveShadow>
                <boxGeometry args={[w - 0.16, 0.04, depth - 0.04]} />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* All cloth volumes across all units in ONE draw call */}
      <instancedMesh
        ref={booksMeshRef}
        args={[layout.bookGeo, layout.bookMat, layout.bodyMatrices.length]}
        castShadow={false}
        receiveShadow
        frustumCulled={false}
      />
      {/* All antique-gold spine bands in ONE draw call */}
      <instancedMesh
        ref={bandsMeshRef}
        args={[layout.bandGeo, layout.bandMat, layout.bandMatrices.length]}
        castShadow={false}
        receiveShadow={false}
        frustumCulled={false}
      />
    </group>
  );
}
