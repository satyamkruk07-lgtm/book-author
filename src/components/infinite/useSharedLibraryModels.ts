"use client";

import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export const SHARED_MODEL_PATHS = {
  chandelier: "/assets/library-opt/models/Chandelier_01.glb",
  cabinet: "/assets/library-opt/models/GothicCabinet_01.glb",
  console: "/assets/library-opt/models/ClassicConsole_01.glb",
  bust: "/assets/library-opt/models/marble_bust_01.glb",
  books: "/assets/library-opt/models/book_encyclopedia_set_01.glb",
  door: "/assets/library-opt/models/large_castle_door.glb",
  oilLamp: "/assets/library-opt/models/vintage_oil_lamp.glb",
  clock: "/assets/library-opt/models/vintage_grandfather_clock_01.glb",
  armchair: "/assets/library-opt/models/ArmChair_01.glb",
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
