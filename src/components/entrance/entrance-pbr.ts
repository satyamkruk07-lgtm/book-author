import * as THREE from "three";

export type LoadedPBRSet = {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
  aoMap: THREE.Texture;
  dispose: () => void;
};

const TEXTURE_LOADER = new THREE.TextureLoader();

function configureMap(
  tex: THREE.Texture,
  isColor: boolean,
  repeatX: number,
  repeatY: number,
): THREE.Texture {
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Loads a photographed Poly Haven CC0 1K PBR texture set from local `/public`.
 * Zero external requests.
 */
export function loadLocalPBRSet(
  id:
    | "dark_paneled_wood"
    | "american_walnut_veneer"
    | "marble_tiles"
    | "large_sandstone_blocks_01",
  repeatX = 2,
  repeatY = 2,
): LoadedPBRSet {
  const base = `/assets/library/textures/${id}`;
  const map = configureMap(TEXTURE_LOADER.load(`${base}/albedo.jpg`), true, repeatX, repeatY);
  const normalMap = configureMap(TEXTURE_LOADER.load(`${base}/normal.jpg`), false, repeatX, repeatY);
  const roughnessMap = configureMap(TEXTURE_LOADER.load(`${base}/roughness.jpg`), false, repeatX, repeatY);
  const aoMap = configureMap(TEXTURE_LOADER.load(`${base}/ao.jpg`), false, repeatX, repeatY);

  return {
    map,
    normalMap,
    roughnessMap,
    aoMap,
    dispose: () => {
      map.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
      aoMap.dispose();
    },
  };
}
