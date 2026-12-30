"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import {
  CAMERA_LOOK_WAYPOINTS,
  CAMERA_POS_WAYPOINTS,
  FLOATING_GALLERY_VOLUMES,
  libraryScrollState,
} from "./library-data";

type LibraryCameraProps = {
  isMobile: boolean;
};

/**
 * Continuous Catmull-Rom camera trajectory driven by shared `libraryScrollState`.
 * Zero React state updates per frame. Reads `state.camera` directly inside
 * `useFrame` for React 19 / compiler immutability cleanliness.
 */
export function LibraryCamera({ isMobile }: LibraryCameraProps) {
  const curves = useMemo(() => {
    const posCurve = new THREE.CatmullRomCurve3(
      CAMERA_POS_WAYPOINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      false,
      "catmullrom",
      0.5,
    );
    const lookCurve = new THREE.CatmullRomCurve3(
      CAMERA_LOOK_WAYPOINTS.map(([x, y, z]) => new THREE.Vector3(x, y, z)),
      false,
      "catmullrom",
      0.5,
    );
    return { posCurve, lookCurve };
  }, []);

  const targetPos = useRef(new THREE.Vector3());
  const targetLook = useRef(new THREE.Vector3());
  const smoothedLook = useRef(new THREE.Vector3(0, 2.45, -10));
  const initialized = useRef(false);
  const lastMobileFov = useRef<number | null>(null);

  useFrame((state, rawDelta) => {
    const cam = state.camera;
    const desiredFov = isMobile ? 58 : 44;
    if (
      cam instanceof THREE.PerspectiveCamera &&
      lastMobileFov.current !== desiredFov
    ) {
      cam.fov = desiredFov;
      cam.near = 0.2;
      cam.far = 90;
      cam.updateProjectionMatrix();
      lastMobileFov.current = desiredFov;
    }

    const delta = Math.min(rawDelta, 0.05);
    const reduced = libraryScrollState.reducedMotion;

    if (reduced) {
      libraryScrollState.currentProgress = libraryScrollState.targetProgress;
    } else {
      libraryScrollState.currentProgress = THREE.MathUtils.damp(
        libraryScrollState.currentProgress,
        libraryScrollState.targetProgress,
        4.2,
        delta,
      );
    }

    const t = Math.min(1, Math.max(0, libraryScrollState.currentProgress));
    curves.posCurve.getPointAt(t, targetPos.current);
    curves.lookCurve.getPointAt(t, targetLook.current);

    // Subtle pointer parallax (desktop only, skipped when reduced motion)
    if (!isMobile && !reduced) {
      const px = libraryScrollState.pointerX;
      const py = libraryScrollState.pointerY;
      targetPos.current.x += px * 0.42;
      targetPos.current.y += py * -0.18;
      targetLook.current.x += px * 0.55;
      targetLook.current.y += py * -0.25;
    }

    // Subtle camera focus glide when a floating volume is selected in Zone 03
    const selectedId = libraryScrollState.selectedVolumeId;
    if (selectedId && t > 0.6) {
      const vol = FLOATING_GALLERY_VOLUMES.find((v) => v.id === selectedId);
      if (vol) {
        targetPos.current.set(
          vol.position[0] * 0.72,
          vol.position[1] + 0.12,
          vol.position[2] + (isMobile ? 5.6 : 4.6),
        );
        targetLook.current.set(
          vol.position[0],
          vol.position[1],
          vol.position[2],
        );
      }
    }

    if (!initialized.current || reduced) {
      cam.position.copy(targetPos.current);
      smoothedLook.current.copy(targetLook.current);
      initialized.current = true;
    } else {
      cam.position.x = THREE.MathUtils.damp(cam.position.x, targetPos.current.x, 5.5, delta);
      cam.position.y = THREE.MathUtils.damp(cam.position.y, targetPos.current.y, 5.5, delta);
      cam.position.z = THREE.MathUtils.damp(cam.position.z, targetPos.current.z, 5.5, delta);

      smoothedLook.current.x = THREE.MathUtils.damp(smoothedLook.current.x, targetLook.current.x, 5.5, delta);
      smoothedLook.current.y = THREE.MathUtils.damp(smoothedLook.current.y, targetLook.current.y, 5.5, delta);
      smoothedLook.current.z = THREE.MathUtils.damp(smoothedLook.current.z, targetLook.current.z, 5.5, delta);
    }

    cam.lookAt(smoothedLook.current);
  });

  return null;
}
