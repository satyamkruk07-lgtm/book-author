"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { createFloorTileTexture, createWalnutTexture } from "./library-textures";

const ARCH_Z_POSITIONS = [5.5, 0.0, -5.5, -11.5, -17.5, -23.5, -29.5, -35.5, -41.5] as const;
const PENDANT_Z_POSITIONS = [2.5, -4.5, -14.5, -21.5, -28.5, -36.5] as const;

/**
 * Continuous classical dark walnut architecture spanning Zones 01, 02 & 03:
 * Entrance nave -> Vaulted Research Gallery -> Semicircular Rotunda Apse.
 */
export function LibraryArchitecture() {
  const resources = useMemo(() => {
    const walnutWallTex = createWalnutTexture(3, 2);
    const walnutTrimTex = createWalnutTexture(1, 4);
    const floorTex = createFloorTileTexture(6, 26);

    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnutWallTex,
      color: "#6b4730",
      roughness: 0.62,
      metalness: 0.08,
    });
    const walnutDarkMat = new THREE.MeshStandardMaterial({
      map: walnutTrimTex,
      color: "#432b1c",
      roughness: 0.56,
      metalness: 0.12,
    });
    const rotundaWallMat = new THREE.MeshStandardMaterial({
      map: walnutTrimTex,
      color: "#3d2618",
      roughness: 0.6,
      metalness: 0.1,
      side: THREE.BackSide,
    });
    const floorMat = new THREE.MeshStandardMaterial({
      map: floorTex,
      color: "#3f332a",
      roughness: 0.34,
      metalness: 0.14,
    });
    const runnerMat = new THREE.MeshStandardMaterial({
      color: "#2c211b",
      roughness: 0.88,
      metalness: 0.02,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: "#b6945b",
      roughness: 0.3,
      metalness: 0.86,
    });
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: "#1f1611",
      roughness: 0.78,
      metalness: 0.05,
    });
    const lampGlassMat = new THREE.MeshStandardMaterial({
      color: "#fae6c2",
      emissive: "#f0c880",
      emissiveIntensity: 1.5,
      roughness: 0.25,
      metalness: 0.0,
    });

    const archGeo = new THREE.TorusGeometry(6.1, 0.32, 12, 36, Math.PI);
    const rotundaWallGeo = new THREE.CylinderGeometry(8.2, 8.2, 9.2, 36, 1, true, Math.PI * 0.5, Math.PI);
    const rotundaRingGeo = new THREE.TorusGeometry(3.4, 0.09, 12, 48);

    return {
      walnutWallTex,
      walnutTrimTex,
      floorTex,
      walnutMat,
      walnutDarkMat,
      rotundaWallMat,
      floorMat,
      runnerMat,
      brassMat,
      ceilingMat,
      lampGlassMat,
      archGeo,
      rotundaWallGeo,
      rotundaRingGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      resources.walnutWallTex.dispose();
      resources.walnutTrimTex.dispose();
      resources.floorTex.dispose();
      resources.walnutMat.dispose();
      resources.walnutDarkMat.dispose();
      resources.rotundaWallMat.dispose();
      resources.floorMat.dispose();
      resources.runnerMat.dispose();
      resources.brassMat.dispose();
      resources.ceilingMat.dispose();
      resources.lampGlassMat.dispose();
      resources.archGeo.dispose();
      resources.rotundaWallGeo.dispose();
      resources.rotundaRingGeo.dispose();
    };
  }, [resources]);

  return (
    <group name="library-architecture">
      {/* Continuous Honed Stone Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -24]}
        receiveShadow
        material={resources.floorMat}
      >
        <planeGeometry args={[18, 76]} />
      </mesh>

      {/* Central Runner Carpet with Antique Gold Brass Borders */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.015, -20]}
        receiveShadow
        material={resources.runnerMat}
      >
        <planeGeometry args={[3.2, 66]} />
      </mesh>
      <mesh position={[-1.66, 0.02, -20]} material={resources.brassMat}>
        <boxGeometry args={[0.07, 0.02, 66]} />
      </mesh>
      <mesh position={[1.66, 0.02, -20]} material={resources.brassMat}>
        <boxGeometry args={[0.07, 0.02, 66]} />
      </mesh>

      {/* Rotunda Floor Inlay (Zone 03) */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.022, -49.5]}
        material={resources.brassMat}
      >
        <ringGeometry args={[4.85, 4.98, 48]} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0.024, -49.5]}
        material={resources.brassMat}
      >
        <ringGeometry args={[2.55, 2.63, 48]} />
      </mesh>

      {/* Side Structural Walnut Walls */}
      <mesh position={[-6.4, 4.3, -15]} material={resources.walnutDarkMat}>
        <boxGeometry args={[0.5, 8.6, 56]} />
      </mesh>
      <mesh position={[6.4, 4.3, -15]} material={resources.walnutDarkMat}>
        <boxGeometry args={[0.5, 8.6, 56]} />
      </mesh>

      {/* Continuous Wainscot / Cornice Trim */}
      <mesh position={[-6.05, 0.45, -15]} material={resources.walnutMat}>
        <boxGeometry args={[0.3, 0.9, 56]} />
      </mesh>
      <mesh position={[6.05, 0.45, -15]} material={resources.walnutMat}>
        <boxGeometry args={[0.3, 0.9, 56]} />
      </mesh>
      <mesh position={[-5.95, 7.6, -15]} material={resources.brassMat}>
        <boxGeometry args={[0.14, 0.08, 56]} />
      </mesh>
      <mesh position={[5.95, 7.6, -15]} material={resources.brassMat}>
        <boxGeometry args={[0.14, 0.08, 56]} />
      </mesh>

      {/* Coffered Vaulted Ceiling Slab */}
      <mesh position={[0, 8.85, -24]} material={resources.ceilingMat}>
        <boxGeometry args={[18, 0.4, 76]} />
      </mesh>

      {/* Rear Entrance Wall behind camera */}
      <mesh position={[0, 4.4, 14]} material={resources.walnutDarkMat}>
        <boxGeometry args={[16, 9, 0.6]} />
      </mesh>

      {/* Classical Vaulted Rib Arches along Zones 01 -> 03 */}
      {ARCH_Z_POSITIONS.map((z) => (
        <group key={z} position={[0, 0, z]}>
          {/* Left & right pilasters */}
          <mesh position={[-6.0, 3.0, 0]} material={resources.walnutMat}>
            <boxGeometry args={[0.52, 6.0, 0.56]} />
          </mesh>
          <mesh position={[6.0, 3.0, 0]} material={resources.walnutMat}>
            <boxGeometry args={[0.52, 6.0, 0.56]} />
          </mesh>
          {/* Brass pilaster capitals */}
          <mesh position={[-5.96, 5.95, 0]} material={resources.brassMat}>
            <boxGeometry args={[0.62, 0.14, 0.66]} />
          </mesh>
          <mesh position={[5.96, 5.95, 0]} material={resources.brassMat}>
            <boxGeometry args={[0.62, 0.14, 0.66]} />
          </mesh>
          {/* Overhead classical semicircular arch */}
          <mesh
            position={[0, 2.75, 0]}
            geometry={resources.archGeo}
            material={resources.walnutMat}
          />
          {/* Subtle brass keystone */}
          <mesh position={[0, 8.55, 0.15]} material={resources.brassMat}>
            <boxGeometry args={[0.28, 0.42, 0.24]} />
          </mesh>
        </group>
      ))}

      {/* Warm Pendant Lanterns hanging along the nave */}
      {PENDANT_Z_POSITIONS.map((z) => (
        <group key={`lamp-${z}`} position={[0, 6.55, z]}>
          <mesh position={[0, 1.15, 0]} material={resources.brassMat}>
            <cylinderGeometry args={[0.025, 0.025, 2.3, 8]} />
          </mesh>
          <mesh position={[0, 0.06, 0]} material={resources.brassMat}>
            <cylinderGeometry args={[0.32, 0.44, 0.1, 16]} />
          </mesh>
          <mesh position={[0, -0.14, 0]} material={resources.lampGlassMat}>
            <sphereGeometry args={[0.2, 14, 12]} />
          </mesh>
        </group>
      ))}

      {/* Zone 03 — Grand Rotunda Semicircular Apse Wall */}
      <mesh
        position={[0, 4.4, -49.5]}
        rotation={[0, 0, 0]}
        geometry={resources.rotundaWallGeo}
        material={resources.rotundaWallMat}
      />
      <mesh position={[0, 4.4, -57.2]} material={resources.walnutDarkMat}>
        <boxGeometry args={[17, 9.2, 0.6]} />
      </mesh>

      {/* Rotunda Floating Brass Chandelier Halo */}
      <group position={[0, 6.3, -49.8]}>
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          geometry={resources.rotundaRingGeo}
          material={resources.brassMat}
        />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          return (
            <mesh
              key={i}
              position={[Math.cos(angle) * 3.4, -0.12, Math.sin(angle) * 3.4]}
              material={resources.lampGlassMat}
            >
              <sphereGeometry args={[0.12, 10, 8]} />
            </mesh>
          );
        })}
      </group>
    </group>
  );
}
