"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { FlutedPillar } from "@/src/components/entrance/FlutedPillar";
import { createBookCoverTexture } from "@/src/components/library/library-textures";
import { RESEARCH_WINGS, type ResearchWingSpec } from "@/src/lib/infinite-library/content";
import { ArchPortalWall } from "../ArchPortalWall";
import { InstancedShelfStack, type InstancedShelfUnit } from "../InstancedShelfStack";
import type { InfiniteMaterialLibrary } from "../useInfiniteMaterials";

function WingSpecimenVolume({
  wing,
  selected,
  onSelect,
  reducedMotion,
}: {
  wing: ResearchWingSpec;
  selected: boolean;
  onSelect: (id: string) => void;
  reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);
  const sideSign = wing.side === "left" ? -1 : 1;

  const res = useMemo(() => {
    const tex = createBookCoverTexture({
      volumeLabel: wing.code,
      title: wing.shortLabel,
      subtitle: "Research Wing",
      discipline: wing.focusLabel,
      cloth: wing.cloth,
      clothDeep: "#14100d",
      foil: wing.foil,
      muted: "#c6b79f",
      motif: wing.motif,
    });
    const mat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.56,
      metalness: 0.14,
    });
    const bodyMat = new THREE.MeshStandardMaterial({
      color: wing.cloth,
      roughness: 0.68,
      metalness: 0.08,
    });
    return { tex, mat, bodyMat };
  }, [wing]);

  useEffect(() => {
    return () => {
      res.tex.dispose();
      res.mat.dispose();
      res.bodyMat.dispose();
    };
  }, [res]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const lift = selected ? 0.24 : 0;
    const bob = reducedMotion ? 0 : Math.sin(t * 1.1 + wing.z * 0.4) * 0.05;
    ref.current.position.y = 1.9 + lift + bob;
    if (!reducedMotion) {
      ref.current.rotation.y = (sideSign === -1 ? 0.42 : -0.42) + Math.sin(t * 0.6 + wing.z) * 0.06;
    }
  });

  return (
    <group
      ref={ref}
      position={[sideSign * 4.45, 1.9, wing.z]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(wing.id);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "auto";
      }}
    >
      <mesh material={res.bodyMat} castShadow>
        <boxGeometry args={[0.56, 0.84, 0.11]} />
      </mesh>
      <mesh position={[0, 0, 0.057]} material={res.mat}>
        <planeGeometry args={[0.54, 0.82]} />
      </mesh>
    </group>
  );
}

/**
 * Zone 03 — The Eight Research Wings (z: -34.0 .. -68.0)
 * Long vaulted colonnade gallery branching into 8 symmetrical illuminated
 * academic discipline alcoves (4 left, 4 right).
 */
export function ResearchWingsZone({
  materials,
  selectedWingId,
  onSelectWing,
  reducedMotion,
}: {
  materials: InfiniteMaterialLibrary;
  selectedWingId: string | null;
  onSelectWing: (id: string) => void;
  reducedMotion: boolean;
}) {
  const shelfUnits = useMemo<InstancedShelfUnit[]>(() => {
    const units: InstancedShelfUnit[] = [];
    RESEARCH_WINGS.forEach((wing) => {
      const sign = wing.side === "left" ? -1 : 1;
      units.push({
        position: [sign * 6.55, 0, wing.z],
        rotationY: sign === -1 ? Math.PI / 2 : -Math.PI / 2,
        width: 3.1,
        height: 4.8,
        rows: 7,
      });
    });
    return units;
  }, []);

  return (
    <group name="zone-03-research-wings">
      {/* Marble colonnade floor & brass center runner */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -51.0]} receiveShadow material={materials.marbleHallMat}>
        <planeGeometry args={[14.0, 34.4]} />
      </mesh>
      <mesh position={[0, 0.01, -51.0]} material={materials.marbleDarkMat} receiveShadow>
        <boxGeometry args={[3.4, 0.014, 34.2]} />
      </mesh>

      {/* Outer wing walls & coffered ceiling */}
      <mesh position={[-7.0, 3.6, -51.0]} receiveShadow material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 7.2, 34.4]} />
      </mesh>
      <mesh position={[7.0, 3.6, -51.0]} receiveShadow material={materials.panelWallLongMat}>
        <boxGeometry args={[0.42, 7.2, 34.4]} />
      </mesh>
      <mesh position={[0, 7.2, -51.0]} material={materials.ceilingMat}>
        <boxGeometry args={[14.2, 0.36, 34.4]} />
      </mesh>
      {/* Continuous central illuminated skylight strip */}
      <mesh position={[0, 7.0, -51.0]} rotation={[Math.PI / 2, 0, 0]} material={materials.skylightGlassMat}>
        <planeGeometry args={[2.2, 33.4]} />
      </mesh>

      {/* Eight distinct wing display alcoves */}
      {RESEARCH_WINGS.map((wing) => {
        const sign = wing.side === "left" ? -1 : 1;
        const isSelected = selectedWingId === wing.id;
        return (
          <group key={wing.id}>
            {/* Flanking classical columns defining each discipline alcove */}
            <FlutedPillar
              position={[sign * 4.85, 0, wing.z - 1.85]}
              height={6.85}
              radius={0.25}
              material={materials.walnutMat}
              accentMaterial={materials.brassMat}
            />
            {/* Carved stone display pedestal */}
            <mesh position={[sign * 4.45, 0.52, wing.z]} material={materials.stoneMat} receiveShadow castShadow>
              <boxGeometry args={[0.92, 1.04, 0.92]} />
            </mesh>
            <mesh position={[sign * 4.45, 1.06, wing.z]} material={materials.brassMat}>
              <boxGeometry args={[1.02, 0.05, 1.02]} />
            </mesh>
            {/* Overhead transverse beam */}
            <mesh position={[0, 6.82, wing.z]} material={materials.walnutMat}>
              <boxGeometry args={[13.6, 0.32, 0.36]} />
            </mesh>
            {/* Interactive floating discipline volume */}
            <WingSpecimenVolume
              wing={wing}
              selected={isSelected}
              onSelect={onSelectWing}
              reducedMotion={reducedMotion}
            />
            {/* Soft warm alcove spotlight accent */}
            {isSelected ? (
              <pointLight
                position={[sign * 4.2, 3.8, wing.z]}
                intensity={18}
                distance={9}
                decay={1.8}
                color={wing.accentLight}
              />
            ) : null}
          </group>
        );
      })}

      {/* Instanced floor-to-ceiling bookcases lining all 8 discipline alcoves */}
      <InstancedShelfStack
        units={shelfUnits}
        walnutMaterial={materials.walnutDeepMat}
        brassMaterial={materials.brassMat}
        seed={3088}
      />

      {/* Archway portal leading into Zone 04 (Floating Book Gallery rotunda) */}
      <ArchPortalWall
        position={[0, 0, -68.0]}
        width={14.4}
        height={7.4}
        depth={0.62}
        archWidth={6.2}
        archSpringY={3.5}
        material={materials.panelWallMat}
        trimMaterial={materials.walnutMat}
        brassMaterial={materials.brassMat}
      />

      {/* Balanced gallery fill lighting */}
      <pointLight position={[0, 5.4, -44.5]} intensity={32} distance={24} decay={1.6} color="#ffdfa8" />
      <pointLight position={[0, 5.4, -59.5]} intensity={32} distance={24} decay={1.6} color="#ffdfa8" />
    </group>
  );
}
