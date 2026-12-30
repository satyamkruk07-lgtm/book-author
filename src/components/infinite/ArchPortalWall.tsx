"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";

export type ArchPortalWallProps = {
  position: readonly [number, number, number];
  width: number;
  height: number;
  depth?: number;
  archWidth: number;
  archSpringY: number;
  material: THREE.Material;
  trimMaterial?: THREE.Material;
  brassMaterial?: THREE.Material;
};

/**
 * Reusable solid wall pierced by a true semicircular architectural archway
 * (`THREE.Shape` + hole via `ExtrudeGeometry`) so zones connect continuously
 * with real sightlines into distant chambers.
 */
export function ArchPortalWall({
  position,
  width,
  height,
  depth = 0.52,
  archWidth,
  archSpringY,
  material,
  trimMaterial,
  brassMaterial,
}: ArchPortalWallProps) {
  const res = useMemo(() => {
    const hw = width / 2;
    const ahw = archWidth / 2;

    const shape = new THREE.Shape();
    shape.moveTo(-hw, 0);
    shape.lineTo(hw, 0);
    shape.lineTo(hw, height);
    shape.lineTo(-hw, height);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-ahw, 0);
    hole.lineTo(ahw, 0);
    hole.lineTo(ahw, archSpringY);
    hole.absarc(0, archSpringY, ahw, 0, Math.PI, false);
    hole.lineTo(-ahw, 0);
    shape.holes.push(hole);

    const wallGeo = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: false,
      curveSegments: 32,
    });

    const uv = wallGeo.attributes.uv as THREE.BufferAttribute;
    for (let i = 0; i < uv.count; i++) {
      uv.setXY(i, uv.getX(i) * 0.14, uv.getY(i) * 0.14);
    }
    uv.needsUpdate = true;

    const archRingGeo = new THREE.TorusGeometry(ahw + 0.08, 0.12, 12, 36, Math.PI);
    const innerBrassGeo = new THREE.TorusGeometry(ahw + 0.02, 0.035, 10, 36, Math.PI);

    return { wallGeo, archRingGeo, innerBrassGeo, ahw };
  }, [archSpringY, archWidth, depth, height, width]);

  useEffect(() => {
    return () => {
      res.wallGeo.dispose();
      res.archRingGeo.dispose();
      res.innerBrassGeo.dispose();
    };
  }, [res]);

  return (
    <group position={[position[0], position[1], position[2]]}>
      <mesh
        geometry={res.wallGeo}
        position={[0, 0, -depth / 2]}
        material={material}
        castShadow
        receiveShadow
      />
      {trimMaterial ? (
        <>
          <mesh position={[-res.ahw - 0.1, archSpringY / 2, 0]} material={trimMaterial} castShadow>
            <boxGeometry args={[0.24, archSpringY, depth + 0.14]} />
          </mesh>
          <mesh position={[res.ahw + 0.1, archSpringY / 2, 0]} material={trimMaterial} castShadow>
            <boxGeometry args={[0.24, archSpringY, depth + 0.14]} />
          </mesh>
          <mesh position={[0, archSpringY, depth / 2 + 0.02]} geometry={res.archRingGeo} material={trimMaterial} />
          <mesh position={[0, archSpringY, -depth / 2 - 0.02]} geometry={res.archRingGeo} material={trimMaterial} />
        </>
      ) : null}
      {brassMaterial ? (
        <>
          <mesh position={[0, archSpringY, depth / 2 + 0.04]} geometry={res.innerBrassGeo} material={brassMaterial} />
          <mesh position={[0, archSpringY, -depth / 2 - 0.04]} geometry={res.innerBrassGeo} material={brassMaterial} />
        </>
      ) : null}
    </group>
  );
}
