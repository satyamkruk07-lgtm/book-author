"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { FloatingBook } from "./FloatingBook";
import {
  FLOATING_GALLERY_VOLUMES,
  LIBRARY_SUBJECTS,
  type LibraryBookVolume,
  type LibrarySubject,
} from "./library-data";

export type LibraryZoneManagerProps = {
  selectedVolumeId: string | null;
  selectedSubjectId: string | null;
  onSelectVolume: (volume: LibraryBookVolume) => void;
  onSelectSubject: (subject: LibrarySubject) => void;
};

/**
 * Populates the interconnected showcase zones inside the single 3D Canvas:
 * - Zone 02: 7 academic discipline pedestals with floating hardcover books
 * - Zone 03: 5 selected illustrative hardcover volumes emerging in the rotunda
 */
export function LibraryZoneManager({
  selectedVolumeId,
  selectedSubjectId,
  onSelectVolume,
  onSelectSubject,
}: LibraryZoneManagerProps) {
  const pedestalMats = useMemo(() => {
    const walnut = new THREE.MeshStandardMaterial({
      color: "#402819",
      roughness: 0.54,
      metalness: 0.1,
    });
    const brass = new THREE.MeshStandardMaterial({
      color: "#b6945b",
      roughness: 0.28,
      metalness: 0.88,
    });
    const brassActive = new THREE.MeshStandardMaterial({
      color: "#e2ca96",
      emissive: "#b6945b",
      emissiveIntensity: 0.55,
      roughness: 0.25,
      metalness: 0.88,
    });
    return { walnut, brass, brassActive };
  }, []);

  useEffect(() => {
    return () => {
      pedestalMats.walnut.dispose();
      pedestalMats.brass.dispose();
      pedestalMats.brassActive.dispose();
    };
  }, [pedestalMats]);

  const subjectCovers = useMemo(
    () =>
      LIBRARY_SUBJECTS.map((sub, i) => ({
        volumeLabel: `Discipline · 0${i + 1}`,
        title: sub.name,
        subtitle: "Subject Area",
        discipline: sub.focusAreas,
        cloth: sub.cloth,
        clothDeep: "#141210",
        foil: sub.foil,
        muted: "#cabca0",
        motif: sub.motif,
      })),
    [],
  );

  const galleryCovers = useMemo(
    () =>
      FLOATING_GALLERY_VOLUMES.map((vol) => ({
        volumeLabel: vol.volumeLabel,
        title: vol.title,
        subtitle: vol.subtitle,
        discipline: vol.discipline,
        cloth: vol.cloth,
        clothDeep: vol.clothDeep,
        foil: vol.foil,
        muted: vol.muted,
        motif: vol.motif,
      })),
    [],
  );

  return (
    <group name="library-zones">
      {/* ZONE 02 — Research Gallery: 7 Academic Subject Pedestals */}
      <group name="zone-02-research-gallery">
        {LIBRARY_SUBJECTS.map((subject, idx) => {
          const isActive = subject.id === selectedSubjectId;
          const rotY = subject.side === "left" ? 0.58 : -0.58;
          return (
            <group key={subject.id} position={[subject.position[0], 0, subject.position[2]]}>
              {/* Pedestal base */}
              <mesh position={[0, 0.12, 0]} castShadow receiveShadow material={pedestalMats.walnut}>
                <boxGeometry args={[1.18, 0.24, 1.18]} />
              </mesh>
              {/* Walnut column */}
              <mesh position={[0, 0.68, 0]} castShadow receiveShadow material={pedestalMats.walnut}>
                <boxGeometry args={[0.72, 0.9, 0.72]} />
              </mesh>
              {/* Brass collar */}
              <mesh
                position={[0, 1.16, 0]}
                material={isActive ? pedestalMats.brassActive : pedestalMats.brass}
              >
                <boxGeometry args={[0.92, 0.08, 0.92]} />
              </mesh>
              {/* Subtle brass floor halo */}
              <mesh
                position={[0, 0.025, 0]}
                rotation={[-Math.PI / 2, 0, 0]}
                material={isActive ? pedestalMats.brassActive : pedestalMats.brass}
              >
                <ringGeometry args={[0.88, 0.94, 32]} />
              </mesh>
              {/* Floating subject volume */}
              <FloatingBook
                position={[0, 2.15, 0]}
                rotationY={rotY}
                scale={0.72}
                floatOffset={idx * 0.9}
                selected={isActive}
                cover={subjectCovers[idx]}
                onSelect={() => onSelectSubject(subject)}
              />
            </group>
          );
        })}
      </group>

      {/* ZONE 03 — Floating Book Gallery: 5 Selected Illustrative Hardcovers */}
      <group name="zone-03-floating-book-gallery">
        {FLOATING_GALLERY_VOLUMES.map((volume, idx) => (
          <FloatingBook
            key={volume.id}
            position={volume.position}
            rotationY={volume.rotationY}
            scale={idx === 2 ? 1.12 : 0.96}
            floatOffset={idx * 1.15 + 0.5}
            selected={volume.id === selectedVolumeId}
            cover={galleryCovers[idx]}
            onSelect={() => onSelectVolume(volume)}
          />
        ))}
      </group>
    </group>
  );
}
