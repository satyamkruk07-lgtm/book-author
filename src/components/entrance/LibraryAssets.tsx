"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

const MODEL_PATHS = {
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

Object.values(MODEL_PATHS).forEach((path) => useGLTF.preload(path));

/**
 * Clones a loaded GLTF scene, enables shadows on all meshes, normalizes its
 * vertical height to `targetHeight` meters if supplied, and aligns its bottom
 * (or top when `hangFromTop`) cleanly to local y = 0.
 */
function prepareClone(
  source: THREE.Object3D,
  options: { targetHeight?: number; scale?: number; hangFromTop?: boolean } = {},
): THREE.Group {
  const wrapper = new THREE.Group();
  const clone = source.clone(true);

  clone.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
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

export function LibraryAssets({
  progressRef,
}: {
  progressRef: React.RefObject<number>;
}) {
  const chandelierGltf = useGLTF(MODEL_PATHS.chandelier);
  const cabinetGltf = useGLTF(MODEL_PATHS.cabinet);
  const consoleGltf = useGLTF(MODEL_PATHS.console);
  const bustGltf = useGLTF(MODEL_PATHS.bust);
  const booksGltf = useGLTF(MODEL_PATHS.books);
  const doorGltf = useGLTF(MODEL_PATHS.door);
  const oilLampGltf = useGLTF(MODEL_PATHS.oilLamp);
  const clockGltf = useGLTF(MODEL_PATHS.clock);
  const armchairGltf = useGLTF(MODEL_PATHS.armchair);

  const leftLeafRef = useRef<THREE.Object3D | null>(null);
  const rightLeafRef = useRef<THREE.Object3D | null>(null);

  const instances = useMemo(() => {
    const chandelier = prepareClone(chandelierGltf.scene, {
      targetHeight: 1.82,
      hangFromTop: true,
    });

    // 4 towering Gothic carved wooden bookcases along interior walls
    const cabinets = [
      prepareClone(cabinetGltf.scene, { targetHeight: 4.35 }),
      prepareClone(cabinetGltf.scene, { targetHeight: 4.35 }),
      prepareClone(cabinetGltf.scene, { targetHeight: 4.35 }),
      prepareClone(cabinetGltf.scene, { targetHeight: 4.35 }),
    ];

    // Real encyclopedia book sets dressing consoles & rear display bookcase
    const bookRows = [
      prepareClone(booksGltf.scene, { scale: 1.6 }),
      prepareClone(booksGltf.scene, { scale: 1.6 }),
      prepareClone(booksGltf.scene, { scale: 1.35 }),
      prepareClone(booksGltf.scene, { scale: 1.35 }),
    ];

    // SINGLE authentic double-arched castle door (contains frame + hinged left & right leaves)
    const doorAssembly = doorGltf.scene.clone(true);
    doorAssembly.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
    const doorScale = 1.56;
    doorAssembly.scale.setScalar(doorScale);
    // Align bottom to y=0.02 and center frame X (-0.0442 local center -> +0.0442*s)
    doorAssembly.position.set(0.0442 * doorScale, 0.046 * doorScale, 0.04);

    const doorLeftNode = doorAssembly.getObjectByName("large_castle_door_left") ?? null;
    const doorRightNode = doorAssembly.getObjectByName("large_castle_door_right") ?? null;

    // Paired midground classical console tables clearly visible from interior camera
    const consoleLeft = prepareClone(consoleGltf.scene, { targetHeight: 0.96 });
    const consoleRight = prepareClone(consoleGltf.scene, { targetHeight: 0.96 });

    // Sculpted marble bust & glowing vintage brass oil lamp atop midground consoles
    const bust = prepareClone(bustGltf.scene, { targetHeight: 0.62 });
    const oilLamp = prepareClone(oilLampGltf.scene, { targetHeight: 0.64 });

    // Antique grandfather clock framed cleanly between right arched window and right armchair
    const clock = prepareClone(clockGltf.scene, { targetHeight: 2.55 });

    // Paired classic reading armchairs near sunlit rear alcove
    const chairLeft = prepareClone(armchairGltf.scene, { targetHeight: 1.08 });
    const chairRight = prepareClone(armchairGltf.scene, { targetHeight: 1.08 });

    return {
      chandelier,
      cabinets,
      bookRows,
      doorAssembly,
      doorLeftNode,
      doorRightNode,
      consoleLeft,
      consoleRight,
      bust,
      oilLamp,
      clock,
      chairLeft,
      chairRight,
    };
  }, [
    armchairGltf.scene,
    booksGltf.scene,
    bustGltf.scene,
    cabinetGltf.scene,
    chandelierGltf.scene,
    clockGltf.scene,
    consoleGltf.scene,
    doorGltf.scene,
    oilLampGltf.scene,
  ]);

  // Bind live node refs safely outside render mutation warnings
  useFrame((_, rawDelta) => {
    leftLeafRef.current = instances.doorLeftNode;
    rightLeafRef.current = instances.doorRightNode;

    const delta = Math.min(rawDelta, 0.05);
    const p = progressRef.current ?? 0;
    const rawOpen = THREE.MathUtils.clamp((p - 0.08) / 0.28, 0, 1);
    const openEase = rawOpen * rawOpen * (3 - 2 * rawOpen);
    const targetAngle = openEase * Math.PI * 0.56;

    // Right-hand rule around +Y:
    // Left leaf extends along +X from hinge -> +theta swings inward toward -Z
    // Right leaf extends along -X from hinge -> -theta swings inward toward -Z
    if (leftLeafRef.current) {
      leftLeafRef.current.rotation.y = THREE.MathUtils.damp(
        leftLeafRef.current.rotation.y,
        targetAngle,
        4.5,
        delta,
      );
    }
    if (rightLeafRef.current) {
      rightLeafRef.current.rotation.y = THREE.MathUtils.damp(
        rightLeafRef.current.rotation.y,
        -targetAngle,
        4.5,
        delta,
      );
    }
  });

  return (
    <group name="verified-cc0-library-assets">
      {/* Grand ornate chandelier suspended from coffered ceiling beam at atrium center */}
      <primitive object={instances.chandelier} position={[0, 6.08, -5.6]} />

      {/* Single authentic double-arched wooden entrance door + stone arch frame */}
      <primitive object={instances.doorAssembly} position={[0, 0, 0]} />

      {/* Left carved Gothic bookcases */}
      <primitive
        object={instances.cabinets[0]}
        position={[-4.65, 0, -4.45]}
        rotation={[0, Math.PI / 2, 0]}
      />
      <primitive
        object={instances.cabinets[1]}
        position={[-4.65, 0, -8.35]}
        rotation={[0, Math.PI / 2, 0]}
      />

      {/* Right carved Gothic bookcase (flanking right arched sunlit window) */}
      <primitive
        object={instances.cabinets[2]}
        position={[4.65, 0, -4.45]}
        rotation={[0, -Math.PI / 2, 0]}
      />

      {/* Center rear grand focal bookcase */}
      <primitive
        object={instances.cabinets[3]}
        position={[0, 0, -10.85]}
        rotation={[0, 0, 0]}
      />

      {/* Midground classical console tables framed cleanly inside the atrium shot */}
      <primitive
        object={instances.consoleLeft}
        position={[-3.38, 0, -6.35]}
        rotation={[0, Math.PI * 0.44, 0]}
      />
      <primitive
        object={instances.consoleRight}
        position={[3.38, 0, -6.35]}
        rotation={[0, -Math.PI * 0.44, 0]}
      />

      {/* Classical marble bust on left midground console */}
      <primitive
        object={instances.bust}
        position={[-3.22, 0.96, -5.98]}
        rotation={[0, 0.95, 0]}
      />

      {/* Vintage brass oil lamp on right midground console */}
      <primitive object={instances.oilLamp} position={[3.22, 0.96, -5.98]} />

      {/* Real encyclopedia book sets dressing both midground consoles & rear bookcase */}
      <primitive
        object={instances.bookRows[0]}
        position={[-3.36, 0.96, -6.58]}
        rotation={[0, Math.PI * 0.44, 0]}
      />
      <primitive
        object={instances.bookRows[1]}
        position={[3.36, 0.96, -6.58]}
        rotation={[0, -Math.PI * 0.44, 0]}
      />
      <primitive
        object={instances.bookRows[2]}
        position={[-0.65, 1.38, -10.32]}
        rotation={[0, 0, 0]}
      />
      <primitive
        object={instances.bookRows[3]}
        position={[0.65, 1.38, -10.32]}
        rotation={[0, 0, 0]}
      />

      {/* Antique grandfather clock cleanly framed in the right sunlit bay */}
      <primitive
        object={instances.clock}
        position={[4.28, 0, -10.3]}
        rotation={[0, -Math.PI * 0.28, 0]}
      />

      {/* Paired classic reading armchairs near sunlit rear alcove */}
      <primitive
        object={instances.chairLeft}
        position={[-2.15, 0, -8.85]}
        rotation={[0, 0.62, 0]}
      />
      <primitive
        object={instances.chairRight}
        position={[2.15, 0, -8.85]}
        rotation={[0, -0.62, 0]}
      />
    </group>
  );
}
