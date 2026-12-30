"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

type LibraryShelvesProps = {
  isMobile: boolean;
};

const BOOK_PALETTE = [
  "#5a2e22", // oxblood
  "#26333f", // slate navy
  "#303d31", // forest green
  "#4c3626", // walnut brown
  "#2f2732", // deep plum-charcoal
  "#6b5130", // aged bronze
  "#3a3028", // espresso
  "#1e2836", // midnight blue
] as const;

function mulberry(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Floor-to-ceiling walnut shelf bays packed with hundreds of hardcover spines
 * rendered using THREE.InstancedMesh (2 draw calls total for all shelf books!).
 */
export function LibraryShelves({ isMobile }: LibraryShelvesProps) {
  const booksRef = useRef<THREE.InstancedMesh>(null);
  const bandsRef = useRef<THREE.InstancedMesh>(null);

  const data = useMemo(() => {
    const shelfGeo = new THREE.BoxGeometry(0.45, 0.08, 46);
    const shelfMat = new THREE.MeshStandardMaterial({
      color: "#3f2719",
      roughness: 0.58,
      metalness: 0.08,
    });

    const bookGeo = new THREE.BoxGeometry(0.32, 0.58, 0.09);
    const bookMat = new THREE.MeshStandardMaterial({
      roughness: 0.68,
      metalness: 0.06,
    });
    const bandGeo = new THREE.BoxGeometry(0.335, 0.045, 0.094);
    const bandMat = new THREE.MeshStandardMaterial({
      color: "#c4a166",
      roughness: 0.32,
      metalness: 0.85,
    });

    const rand = mulberry(2026);
    const shelfYs = [1.05, 1.88, 2.71, 3.54, 4.37, 5.2, 6.03];
    const bookMatrices: THREE.Matrix4[] = [];
    const bandMatrices: THREE.Matrix4[] = [];
    const colors: THREE.Color[] = [];

    const dummy = new THREE.Object3D();
    const bandDummy = new THREE.Object3D();
    const step = isMobile ? 0.28 : 0.165;

    for (const side of [-1, 1] as const) {
      const baseX = side * 5.88;
      for (const sy of shelfYs) {
        for (let z = 8.5; z >= -39.5; z -= step) {
          // Leave clean gaps at pilasters
          const nearArch = [5.5, 0, -5.5, -11.5, -17.5, -23.5, -29.5, -35.5].some(
            (az) => Math.abs(z - az) < 0.48,
          );
          if (nearArch) continue;
          if (rand() < 0.08) continue; // occasional breathing gap

          const hScale = 0.78 + rand() * 0.42;
          const tScale = 0.65 + rand() * 0.95;
          const dScale = 0.88 + rand() * 0.2;
          const tilt = rand() < 0.05 ? (rand() - 0.5) * 0.22 : 0;
          const bookY = sy + 0.04 + (0.58 * hScale) / 2;

          dummy.position.set(baseX - side * (rand() * 0.05), bookY, z);
          dummy.rotation.set(tilt, 0, 0);
          dummy.scale.set(dScale, hScale, tScale);
          dummy.updateMatrix();
          bookMatrices.push(dummy.matrix.clone());

          bandDummy.position.set(
            dummy.position.x - side * 0.008,
            bookY + (0.04 + rand() * 0.14) * hScale,
            z,
          );
          bandDummy.rotation.set(tilt, 0, 0);
          bandDummy.scale.set(dScale, 1, tScale);
          bandDummy.updateMatrix();
          bandMatrices.push(bandDummy.matrix.clone());

          const hex = BOOK_PALETTE[Math.floor(rand() * BOOK_PALETTE.length)];
          colors.push(new THREE.Color(hex));
        }
      }
    }

    // Rear rotunda backdrop shelf arc (Zone 03)
    const arcRadius = 7.45;
    const apseShelfYs = [1.2, 2.1, 3.0, 3.9, 4.8, 5.7];
    const apseShelfMatrices: THREE.Matrix4[] = [];
    for (const sy of apseShelfYs) {
      const segCount = 16;
      for (let s = 0; s < segCount; s++) {
        const aMid = Math.PI * 0.12 + ((s + 0.5) / segCount) * Math.PI * 0.76;
        dummy.position.set(Math.cos(aMid) * arcRadius, sy - 0.03, -49.5 - Math.sin(aMid) * arcRadius);
        dummy.rotation.set(0, -aMid + Math.PI * 0.5, 0);
        dummy.scale.set(1.0, 1.0, 1.0);
        dummy.updateMatrix();
        apseShelfMatrices.push(dummy.matrix.clone());
      }
      const count = isMobile ? 22 : 42;
      for (let i = 0; i < count; i++) {
        const angle = Math.PI * 0.14 + (i / (count - 1)) * Math.PI * 0.72;
        const x = Math.cos(angle) * arcRadius;
        const z = -49.5 - Math.sin(angle) * arcRadius;
        const hScale = 0.8 + rand() * 0.36;
        const tScale = 0.75 + rand() * 0.8;
        const bookY = sy + (0.58 * hScale) / 2;

        dummy.position.set(x, bookY, z);
        dummy.rotation.set(0, -angle + Math.PI * 0.5, 0);
        dummy.scale.set(1, hScale, tScale);
        dummy.updateMatrix();
        bookMatrices.push(dummy.matrix.clone());

        bandDummy.position.set(x, bookY + (0.04 + rand() * 0.12) * hScale, z);
        bandDummy.rotation.set(0, -angle + Math.PI * 0.5, 0);
        bandDummy.scale.set(1, 1, tScale);
        bandDummy.updateMatrix();
        bandMatrices.push(bandDummy.matrix.clone());

        const hex = BOOK_PALETTE[Math.floor(rand() * BOOK_PALETTE.length)];
        colors.push(new THREE.Color(hex));
      }
    }

    const apsePlankGeo = new THREE.BoxGeometry(0.54, 0.075, 1.18);

    return {
      shelfGeo,
      shelfMat,
      apsePlankGeo,
      apseShelfMatrices,
      bookGeo,
      bookMat,
      bandGeo,
      bandMat,
      shelfYs,
      bookMatrices,
      bandMatrices,
      colors,
    };
  }, [isMobile]);

  useEffect(() => {
    const books = booksRef.current;
    const bands = bandsRef.current;
    if (!books || !bands) return;

    for (let i = 0; i < data.bookMatrices.length; i++) {
      books.setMatrixAt(i, data.bookMatrices[i]);
      books.setColorAt(i, data.colors[i]);
      bands.setMatrixAt(i, data.bandMatrices[i]);
    }
    books.instanceMatrix.needsUpdate = true;
    if (books.instanceColor) books.instanceColor.needsUpdate = true;
    bands.instanceMatrix.needsUpdate = true;
  }, [data]);

  useEffect(() => {
    return () => {
      data.shelfGeo.dispose();
      data.shelfMat.dispose();
      data.apsePlankGeo.dispose();
      data.bookGeo.dispose();
      data.bookMat.dispose();
      data.bandGeo.dispose();
      data.bandMat.dispose();
    };
  }, [data]);

  const apsePlanksRef = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const planks = apsePlanksRef.current;
    if (!planks) return;
    for (let i = 0; i < data.apseShelfMatrices.length; i++) {
      planks.setMatrixAt(i, data.apseShelfMatrices[i]);
    }
    planks.instanceMatrix.needsUpdate = true;
  }, [data]);

  return (
    <group name="library-shelves">
      {/* Horizontal walnut planks on both sides */}
      {[-1, 1].map((side) =>
        data.shelfYs.map((sy) => (
          <mesh
            key={`plank-${side}-${sy}`}
            position={[side * 5.9, sy, -14.5]}
            geometry={data.shelfGeo}
            material={data.shelfMat}
          />
        )),
      )}

      {/* Curved rotunda shelf ledges beneath rear apse volumes */}
      <instancedMesh
        ref={apsePlanksRef}
        args={[data.apsePlankGeo, data.shelfMat, data.apseShelfMatrices.length]}
        frustumCulled={false}
      />

      {/* Instanced decorative hardcover books (1 draw call) */}
      <instancedMesh
        ref={booksRef}
        args={[data.bookGeo, data.bookMat, data.bookMatrices.length]}
        frustumCulled={false}
      />

      {/* Instanced antique-gold spine bands (1 draw call) */}
      <instancedMesh
        ref={bandsRef}
        args={[data.bandGeo, data.bandMat, data.bandMatrices.length]}
        frustumCulled={false}
      />
    </group>
  );
}
