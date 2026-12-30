"use client";

import { Sparkles } from "@react-three/drei";
import { libraryScrollState } from "./library-data";

type LibraryParticlesProps = {
  isMobile: boolean;
};

/**
 * Floating warm antique-gold dust motes across Zones 01–03.
 * Respects `isMobile` (reduced count) and `prefers-reduced-motion` (static speed 0).
 */
export function LibraryParticles({ isMobile }: LibraryParticlesProps) {
  const speed = libraryScrollState.reducedMotion ? 0 : 0.22;

  return (
    <group>
      <Sparkles
        count={isMobile ? 24 : 75}
        speed={speed}
        opacity={0.45}
        color="#d4ba89"
        size={isMobile ? 1.5 : 1.9}
        scale={[10, 6, 22]}
        position={[0, 3.2, -1]}
        noise={0.4}
      />
      <Sparkles
        count={isMobile ? 20 : 60}
        speed={speed}
        opacity={0.38}
        color="#e6cfa3"
        size={isMobile ? 1.4 : 1.8}
        scale={[10, 5.5, 24]}
        position={[0, 3.0, -24]}
        noise={0.45}
      />
      <Sparkles
        count={isMobile ? 18 : 65}
        speed={speed}
        opacity={0.55}
        color="#f0d9ad"
        size={isMobile ? 1.6 : 2.1}
        scale={[12, 5.8, 14]}
        position={[0, 3.1, -49]}
        noise={0.35}
      />
    </group>
  );
}
