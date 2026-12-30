"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

export type ArchedWindowProps = {
  position: readonly [number, number, number];
  rotationY?: number;
  width?: number;
  height?: number;
  frameMaterial: THREE.Material;
  reducedMotion?: boolean;
  showRays?: boolean;
  rayIntensity?: number;
  rayLength?: number;
  rayTiltX?: number;
  showFloorPool?: boolean;
};

const RAY_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const RAY_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  void main() {
    // Brightest near the window pane (vUv.y ~ 1), fading softly toward floor (vUv.y ~ 0)
    float along = smoothstep(0.0, 0.28, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
    float edge = pow(abs(dot(vNormal, vViewDir)), 0.78);
    float shimmer = 0.9 + 0.1 * sin(uTime * 0.4 + vUv.y * 4.5 + vUv.x * 6.0);
    float alpha = along * edge * uIntensity * shimmer;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

function createSunlitSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    // Golden afternoon gradient from pale sky zenith to bright warm horizon glow
    const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
    grad.addColorStop(0, "#cfe1f2");
    grad.addColorStop(0.28, "#f0e8d4");
    grad.addColorStop(0.62, "#ffeac0");
    grad.addColorStop(0.88, "#fff6df");
    grad.addColorStop(1, "#e8d6b2");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Soft bright sun bloom peeking through upper panes
    const sun = ctx.createRadialGradient(
      canvas.width * 0.62,
      canvas.height * 0.34,
      8,
      canvas.width * 0.62,
      canvas.height * 0.34,
      190,
    );
    sun.addColorStop(0, "rgba(255, 250, 232, 0.95)");
    sun.addColorStop(0.45, "rgba(255, 234, 185, 0.55)");
    sun.addColorStop(1, "rgba(255, 234, 185, 0)");
    ctx.fillStyle = sun;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Very soft distant silhouette trees/courtyard haze near bottom 15%
    ctx.fillStyle = "rgba(165, 146, 114, 0.16)";
    ctx.fillRect(0, canvas.height * 0.86, canvas.width, canvas.height * 0.14);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createFloorSunPoolTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
    grad.addColorStop(0, "rgba(255, 236, 188, 0.42)");
    grad.addColorStop(0.55, "rgba(255, 224, 165, 0.16)");
    grad.addColorStop(1, "rgba(255, 220, 150, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Classical arched sunlit window placed proud of the interior wall face so
 * opaque paneling never bleeds through. Uses a painted golden afternoon sky
 * gradient backdrop, subtle reflective glazing (no transmission artifacts),
 * walnut mullions, and soft additive GLSL god-ray shafts.
 */
export function ArchedWindow({
  position,
  rotationY = 0,
  width = 2.6,
  height = 4.6,
  frameMaterial,
  reducedMotion = false,
  showRays = true,
  rayIntensity = 0.24,
  rayLength = 8.2,
  rayTiltX = -Math.PI * 0.37,
  showFloorPool = false,
}: ArchedWindowProps) {
  const rayMatRef = useRef<THREE.ShaderMaterial>(null);

  const resources = useMemo(() => {
    const r = width / 2;
    const rectH = height - r;

    const skyTex = createSunlitSkyTexture();
    const poolTex = createFloorSunPoolTexture();

    // Positioned clearly IN FRONT of wall face (local z = +0.05) so wall never clips through
    const skyGlowMat = new THREE.MeshBasicMaterial({
      map: skyTex,
      toneMapped: false,
    });

    // Subtle reflective architectural glazing layer (avoids Three.js transmission background bug)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#fff8e8",
      roughness: 0.06,
      metalness: 0.12,
      transparent: true,
      opacity: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      envMapIntensity: 1.6,
      depthWrite: false,
    });

    const rayMat = new THREE.ShaderMaterial({
      vertexShader: RAY_VERTEX,
      fragmentShader: RAY_FRAGMENT,
      uniforms: {
        uTime: { value: 0 },
        uIntensity: { value: rayIntensity },
        uColor: { value: new THREE.Color("#ffd996") },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });

    const poolMat = new THREE.MeshBasicMaterial({
      map: poolTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const archGeo = new THREE.TorusGeometry(r, 0.095, 10, 32, Math.PI);
    const rayGeo = new THREE.CylinderGeometry(r * 0.72, r * 1.55, rayLength, 24, 1, true);

    return {
      skyTex,
      poolTex,
      skyGlowMat,
      glassMat,
      rayMat,
      poolMat,
      archGeo,
      rayGeo,
      r,
      rectH,
    };
  }, [height, rayIntensity, rayLength, width]);

  useEffect(() => {
    return () => {
      resources.skyTex.dispose();
      resources.poolTex.dispose();
      resources.skyGlowMat.dispose();
      resources.glassMat.dispose();
      resources.rayMat.dispose();
      resources.poolMat.dispose();
      resources.archGeo.dispose();
      resources.rayGeo.dispose();
    };
  }, [resources]);

  useFrame((state) => {
    if (reducedMotion || !rayMatRef.current) return;
    rayMatRef.current.uniforms.uTime.value = state.clock.elapsedTime;
  });

  const { r, rectH } = resources;

  return (
    <group position={[position[0], position[1], position[2]]} rotation={[0, rotationY, 0]}>
      {/* Bright sunlit exterior daylight pane placed proud of the solid interior wall */}
      <mesh position={[0, rectH / 2, 0.06]} material={resources.skyGlowMat}>
        <planeGeometry args={[width - 0.1, rectH]} />
      </mesh>
      <mesh position={[0, rectH, 0.06]} material={resources.skyGlowMat}>
        <circleGeometry args={[r - 0.05, 32, 0, Math.PI]} />
      </mesh>

      {/* Reflective clear glass layer */}
      <mesh position={[0, rectH / 2, 0.1]} material={resources.glassMat}>
        <planeGeometry args={[width - 0.1, rectH]} />
      </mesh>
      <mesh position={[0, rectH, 0.1]} material={resources.glassMat}>
        <circleGeometry args={[r - 0.05, 32, 0, Math.PI]} />
      </mesh>

      {/* Outer carved walnut window casing */}
      <mesh position={[-r, rectH / 2, 0.13]} material={frameMaterial} castShadow>
        <boxGeometry args={[0.16, rectH, 0.3]} />
      </mesh>
      <mesh position={[r, rectH / 2, 0.13]} material={frameMaterial} castShadow>
        <boxGeometry args={[0.16, rectH, 0.3]} />
      </mesh>
      <mesh position={[0, 0, 0.17]} material={frameMaterial} castShadow receiveShadow>
        <boxGeometry args={[width + 0.36, 0.18, 0.42]} />
      </mesh>
      <mesh position={[0, rectH, 0.14]} geometry={resources.archGeo} material={frameMaterial} />

      {/* Classical transom & vertical/horizontal mullions */}
      <mesh position={[0, rectH, 0.12]} material={frameMaterial}>
        <boxGeometry args={[width, 0.1, 0.12]} />
      </mesh>
      <mesh position={[0, rectH * 0.5, 0.12]} material={frameMaterial}>
        <boxGeometry args={[width, 0.065, 0.09]} />
      </mesh>
      <mesh position={[-width * 0.18, rectH / 2, 0.12]} material={frameMaterial}>
        <boxGeometry args={[0.06, rectH, 0.09]} />
      </mesh>
      <mesh position={[width * 0.18, rectH / 2, 0.12]} material={frameMaterial}>
        <boxGeometry args={[0.06, rectH, 0.09]} />
      </mesh>
      {/* Delicate arched radial muntins */}
      <mesh position={[0, rectH + r * 0.48, 0.12]} material={frameMaterial}>
        <boxGeometry args={[0.045, r * 0.96, 0.07]} />
      </mesh>

      {/* Volumetric-looking sunlit ray shaft angling inward across the marble floor */}
      {showRays ? (
        <mesh
          ref={(node) => {
            if (node) rayMatRef.current = resources.rayMat;
          }}
          position={[0.0, rectH * 0.48, rayLength * 0.44]}
          rotation={[rayTiltX, 0, 0]}
          geometry={resources.rayGeo}
          material={resources.rayMat}
        />
      ) : null}

      {/* Soft sun pool projected across marble floor */}
      {showFloorPool ? (
        <mesh
          position={[0.0, -position[1] + 0.015, rayLength * 0.48]}
          rotation={[-Math.PI / 2, 0, 0]}
          material={resources.poolMat}
        >
          <planeGeometry args={[width * 2.1, rayLength * 0.7]} />
        </mesh>
      ) : null}
    </group>
  );
}
