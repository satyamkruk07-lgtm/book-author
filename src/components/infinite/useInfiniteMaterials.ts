"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { loadLocalPBRSet, type LoadedPBRSet } from "@/src/components/entrance/entrance-pbr";

export type InfiniteMaterialLibrary = {
  sets: LoadedPBRSet[];
  panelWallMat: THREE.MeshStandardMaterial;
  panelWallLongMat: THREE.MeshStandardMaterial;
  walnutMat: THREE.MeshStandardMaterial;
  walnutDeepMat: THREE.MeshStandardMaterial;
  marbleFloorMat: THREE.MeshPhysicalMaterial;
  marbleHallMat: THREE.MeshPhysicalMaterial;
  marbleDarkMat: THREE.MeshPhysicalMaterial;
  stoneMat: THREE.MeshStandardMaterial;
  stoneColMat: THREE.MeshStandardMaterial;
  brassMat: THREE.MeshStandardMaterial;
  bronzeMat: THREE.MeshStandardMaterial;
  ceilingMat: THREE.MeshStandardMaterial;
  skylightGlassMat: THREE.MeshPhysicalMaterial;
  exteriorSkyTex: THREE.CanvasTexture;
  exteriorSkyMat: THREE.MeshBasicMaterial;
  dispose: () => void;
};

function createExteriorSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, "#8eb4d6");
    grad.addColorStop(0.42, "#cfe0ec");
    grad.addColorStop(0.75, "#f3e6cf");
    grad.addColorStop(1, "#e2cfa8");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Loads the 4 verified local Poly Haven 1K PBR sets ONCE for the entire
 * 10-zone Infinite Library world so GPU memory stays lean and all zones share
 * consistent photorealistic architectural materials.
 */
export function useInfiniteMaterials(): InfiniteMaterialLibrary {
  const lib = useMemo<InfiniteMaterialLibrary>(() => {
    const woodPanels = loadLocalPBRSet("dark_paneled_wood", 2.0, 1.25);
    const woodPanelsLong = loadLocalPBRSet("dark_paneled_wood", 4.0, 2.0);
    const walnut = loadLocalPBRSet("american_walnut_veneer", 1.0, 1.5);
    const marble = loadLocalPBRSet("marble_tiles", 1.85, 1.85);
    const marbleHall = loadLocalPBRSet("marble_tiles", 3.5, 6.0);
    const stone = loadLocalPBRSet("large_sandstone_blocks_01", 2.0, 1.5);
    const stoneCol = loadLocalPBRSet("large_sandstone_blocks_01", 1.0, 1.2);
    const exteriorSkyTex = createExteriorSkyTexture();

    const panelWallMat = new THREE.MeshStandardMaterial({
      map: woodPanels.map,
      normalMap: woodPanels.normalMap,
      roughnessMap: woodPanels.roughnessMap,
      aoMap: woodPanels.aoMap,
      color: "#6e4f3a",
      roughness: 0.86,
      metalness: 0.04,
      envMapIntensity: 0.44,
    });

    const panelWallLongMat = new THREE.MeshStandardMaterial({
      map: woodPanelsLong.map,
      normalMap: woodPanelsLong.normalMap,
      roughnessMap: woodPanelsLong.roughnessMap,
      aoMap: woodPanelsLong.aoMap,
      color: "#654733",
      roughness: 0.85,
      metalness: 0.04,
      envMapIntensity: 0.42,
    });

    const walnutMat = new THREE.MeshStandardMaterial({
      map: walnut.map,
      normalMap: walnut.normalMap,
      roughnessMap: walnut.roughnessMap,
      aoMap: walnut.aoMap,
      color: "#5f3f29",
      roughness: 0.66,
      metalness: 0.06,
      envMapIntensity: 0.54,
    });

    const walnutDeepMat = new THREE.MeshStandardMaterial({
      map: walnut.map,
      normalMap: walnut.normalMap,
      roughnessMap: walnut.roughnessMap,
      aoMap: walnut.aoMap,
      color: "#3f291a",
      roughness: 0.72,
      metalness: 0.05,
      envMapIntensity: 0.42,
    });

    const marbleFloorMat = new THREE.MeshPhysicalMaterial({
      map: marble.map,
      normalMap: marble.normalMap,
      roughnessMap: marble.roughnessMap,
      aoMap: marble.aoMap,
      color: "#d8cebd",
      roughness: 0.24,
      metalness: 0.05,
      clearcoat: 0.56,
      clearcoatRoughness: 0.16,
      envMapIntensity: 1.15,
    });

    const marbleHallMat = new THREE.MeshPhysicalMaterial({
      map: marbleHall.map,
      normalMap: marbleHall.normalMap,
      roughnessMap: marbleHall.roughnessMap,
      aoMap: marbleHall.aoMap,
      color: "#d0c4b0",
      roughness: 0.26,
      metalness: 0.05,
      clearcoat: 0.52,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.05,
    });

    const marbleDarkMat = new THREE.MeshPhysicalMaterial({
      map: marble.map,
      normalMap: marble.normalMap,
      roughnessMap: marble.roughnessMap,
      aoMap: marble.aoMap,
      color: "#6b5d4f",
      roughness: 0.28,
      metalness: 0.06,
      clearcoat: 0.48,
      clearcoatRoughness: 0.2,
      envMapIntensity: 0.9,
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      map: stone.map,
      normalMap: stone.normalMap,
      roughnessMap: stone.roughnessMap,
      aoMap: stone.aoMap,
      color: "#e2d4bc",
      roughness: 0.82,
      metalness: 0.02,
      envMapIntensity: 0.82,
    });

    const stoneColMat = new THREE.MeshStandardMaterial({
      map: stoneCol.map,
      normalMap: stoneCol.normalMap,
      roughnessMap: stoneCol.roughnessMap,
      aoMap: stoneCol.aoMap,
      color: "#e5d8c2",
      roughness: 0.78,
      metalness: 0.02,
      envMapIntensity: 0.86,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: "#c8a361",
      roughness: 0.24,
      metalness: 0.9,
      envMapIntensity: 1.25,
    });

    const bronzeMat = new THREE.MeshStandardMaterial({
      color: "#7f603a",
      roughness: 0.34,
      metalness: 0.84,
      envMapIntensity: 1.0,
    });

    const ceilingMat = new THREE.MeshStandardMaterial({
      map: woodPanels.map,
      normalMap: woodPanels.normalMap,
      roughnessMap: woodPanels.roughnessMap,
      color: "#432c1d",
      roughness: 0.78,
      metalness: 0.04,
      envMapIntensity: 0.38,
    });

    const skylightGlassMat = new THREE.MeshPhysicalMaterial({
      color: "#fff3d6",
      emissive: "#ffe4b0",
      emissiveIntensity: 0.65,
      roughness: 0.14,
      metalness: 0.05,
      transparent: true,
      opacity: 0.88,
      toneMapped: false,
    });

    const exteriorSkyMat = new THREE.MeshBasicMaterial({
      map: exteriorSkyTex,
      side: THREE.BackSide,
      toneMapped: false,
    });

    const sets = [woodPanels, woodPanelsLong, walnut, marble, marbleHall, stone, stoneCol];
    const mats = [
      panelWallMat,
      panelWallLongMat,
      walnutMat,
      walnutDeepMat,
      marbleFloorMat,
      marbleHallMat,
      marbleDarkMat,
      stoneMat,
      stoneColMat,
      brassMat,
      bronzeMat,
      ceilingMat,
      skylightGlassMat,
      exteriorSkyMat,
    ];

    return {
      sets,
      panelWallMat,
      panelWallLongMat,
      walnutMat,
      walnutDeepMat,
      marbleFloorMat,
      marbleHallMat,
      marbleDarkMat,
      stoneMat,
      stoneColMat,
      brassMat,
      bronzeMat,
      ceilingMat,
      skylightGlassMat,
      exteriorSkyTex,
      exteriorSkyMat,
      dispose: () => {
        sets.forEach((s) => s.dispose());
        mats.forEach((m) => m.dispose());
        exteriorSkyTex.dispose();
      },
    };
  }, []);

  useEffect(() => () => lib.dispose(), [lib]);

  return lib;
}
