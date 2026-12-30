"use client";

import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export const SHARED_MODEL_PATHS = {
  chandelier: "/assets/library/models/Chandelier_01/Chandelier_01.gltf",
  cabinet: "/assets/library/models/GothicCabinet_01/GothicCabinet_01.gltf",
  console: "/assets/library/models/ClassicConsole_01/ClassicConsole_01.gltf",
  bust: "/assets/library/models/marble_bust_01/marble_bust_01.gltf",
  books: "/assets/library/models/book_encyclopedia_set_01/book_encyclopedia_set_01.gltf",
  door: "/assets/library/models/large_castle_door/large_castle_door.gltf",
  oilLamp: "/assets/library/models/vintage_oil_lamp/vintage_oil_lamp.gltf",
  clock: "/assets/library/models/vintage_grandfather_clock_01/vintage_grandfather_clock_01.gltf",
  armchair: "/assets/library/models/ArmChair_01/ArmChair_01.gltf",
} as const;

Object.values(SHARED_MODEL_PATHS).forEach((p) => useGLTF.preload(p));

/**
 * Clones a cached GLTF scene, enables shadow casting/receiving, normalizes height
 * or uniform scale, and aligns bottom (or top when `hangFromTop`) cleanly to y = 0.
 */
export function cloneAndGroundModel(
  source: THREE.Object3D,
  options: { targetHeight?: number; scale?: number; hangFromTop?: boolean; castShadow?: boolean } = {},
): THREE.Group {
  const wrapper = new THREE.Group();
  const clone = source.clone(true);
  const cast = options.castShadow ?? true;

  clone.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = cast;
      child.receiveShadow = true;
    }
  });

  wrapper.add(clone);
  wrapper.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(clone);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  let s = options.scale ?? 1;
  if (options.targetHeight && size.y > 0.0001) {
    s = options.targetHeight / size.y;
  }
  clone.scale.multiplyScalar(s);
  clone.position.x -= center.x * s;
  clone.position.z -= center.z * s;

  wrapper.updateMatrixWorld(true);
  const scaledBox = new THREE.Box3().setFromObject(clone);
  if (options.hangFromTop) {
    clone.position.y -= scaledBox.max.y;
  } else {
    clone.position.y -= scaledBox.min.y;
  }

  return wrapper;
}

export function useSharedLibraryModels() {
  return {
    chandelier: useGLTF(SHARED_MODEL_PATHS.chandelier).scene,
    cabinet: useGLTF(SHARED_MODEL_PATHS.cabinet).scene,
    console: useGLTF(SHARED_MODEL_PATHS.console).scene,
    bust: useGLTF(SHARED_MODEL_PATHS.bust).scene,
    books: useGLTF(SHARED_MODEL_PATHS.books).scene,
    door: useGLTF(SHARED_MODEL_PATHS.door).scene,
    oilLamp: useGLTF(SHARED_MODEL_PATHS.oilLamp).scene,
    clock: useGLTF(SHARED_MODEL_PATHS.clock).scene,
    armchair: useGLTF(SHARED_MODEL_PATHS.armchair).scene,
  };
}
