"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

export type FlutedPillarProps = {
  position: readonly [number, number, number];
  height?: number;
  radius?: number;
  material: THREE.Material;
  accentMaterial?: THREE.Material;
};

/**
 * Classical fluted architectural column built with LatheGeometry base/capital
 * moldings and a fluted shaft (no primitive untextured cylinders).
 */
export function FlutedPillar({
  position,
  height = 5.8,
  radius = 0.34,
  material,
  accentMaterial,
}: FlutedPillarProps) {
  const geos = useMemo(() => {
    const baseProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 1.48, 0),
      new THREE.Vector2(radius * 1.48, 0.14),
      new THREE.Vector2(radius * 1.32, 0.2),
      new THREE.Vector2(radius * 1.38, 0.3),
      new THREE.Vector2(radius * 1.24, 0.38),
      new THREE.Vector2(radius * 1.12, 0.44),
      new THREE.Vector2(radius * 1.02, 0.56),
      new THREE.Vector2(0, 0.56),
    ];
    const baseGeo = new THREE.LatheGeometry(baseProfile, 28);

    const capProfile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.92, 0),
      new THREE.Vector2(radius * 1.08, 0.08),
      new THREE.Vector2(radius * 1.0, 0.16),
      new THREE.Vector2(radius * 1.22, 0.32),
      new THREE.Vector2(radius * 1.38, 0.44),
      new THREE.Vector2(radius * 1.32, 0.52),
      new THREE.Vector2(radius * 1.48, 0.56),
      new THREE.Vector2(radius * 1.48, 0.68),
      new THREE.Vector2(0, 0.68),
    ];
    const capGeo = new THREE.LatheGeometry(capProfile, 28);

    // Gently tapered fluted shaft using high-segment cylinder with radial vertex fluting
    const shaftHeight = Math.max(0.8, height - 1.24);
    const shaftGeo = new THREE.CylinderGeometry(
      radius * 0.91,
      radius * 1.0,
      shaftHeight,
      48,
      1,
      false,
    );
    const pos = shaftGeo.attributes.position as THREE.BufferAttribute;
    const flutes = 16;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const r = Math.hypot(x, z);
      if (r < 0.001) continue;
      const angle = Math.atan2(z, x);
      const wave = Math.sin(angle * flutes);
      const indent = wave > 0 ? wave * radius * 0.055 : 0;
      const scale = (r - indent) / r;
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
    }
    shaftGeo.computeVertexNormals();

    return { baseGeo, capGeo, shaftGeo, shaftHeight };
  }, [height, radius]);

  useEffect(() => {
    return () => {
      geos.baseGeo.dispose();
      geos.capGeo.dispose();
      geos.shaftGeo.dispose();
    };
  }, [geos]);

  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh geometry={geos.baseGeo} material={material} castShadow receiveShadow />
      <mesh
        position={[0, 0.56 + geos.shaftHeight / 2, 0]}
        geometry={geos.shaftGeo}
        material={material}
        castShadow
        receiveShadow
      />
      <mesh
        position={[0, 0.56 + geos.shaftHeight, 0]}
        geometry={geos.capGeo}
        material={material}
        castShadow
        receiveShadow
      />
      {accentMaterial ? (
        <mesh
          position={[0, 0.56 + geos.shaftHeight, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          material={accentMaterial}
        >
          <torusGeometry args={[radius * 0.96, 0.024, 12, 32]} />
        </mesh>
      ) : null}
    </group>
  );
}
