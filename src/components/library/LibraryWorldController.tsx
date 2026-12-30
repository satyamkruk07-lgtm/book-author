"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type RefObject } from "react";
import { libraryScrollState, resolveZoneIndex } from "./library-data";

gsap.registerPlugin(ScrollTrigger);

export type LibraryWorldControllerProps = {
  scrollTrackRef: RefObject<HTMLDivElement | null>;
  progressFillRef: RefObject<HTMLDivElement | null>;
  onZoneChange: (zoneIndex: number) => void;
};

/**
 * Connects the global Lenis scroll track to `libraryScrollState` via a single
 * GSAP ScrollTrigger instance. ZERO React setState calls happen per frame;
 * `onZoneChange` fires strictly when the discrete zone index changes.
 */
export function LibraryWorldController({
  scrollTrackRef,
  progressFillRef,
  onZoneChange,
}: LibraryWorldControllerProps) {
  useEffect(() => {
    const track = scrollTrackRef.current;
    if (!track) return undefined;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    libraryScrollState.reducedMotion = motionQuery.matches;

    const handleMotionChange = (event: MediaQueryListEvent) => {
      libraryScrollState.reducedMotion = event.matches;
    };
    motionQuery.addEventListener("change", handleMotionChange);

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const p = Math.min(1, Math.max(0, self.progress));
        libraryScrollState.targetProgress = p;
        if (libraryScrollState.reducedMotion) {
          libraryScrollState.currentProgress = p;
        }
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        const nextZone = resolveZoneIndex(p);
        if (nextZone !== libraryScrollState.activeZoneIndex) {
          libraryScrollState.activeZoneIndex = nextZone;
          onZoneChange(nextZone);
        }
      },
    });

    // Seed initial state from current scroll offset (e.g. reload mid-page)
    const initial = Math.min(1, Math.max(0, trigger.progress));
    libraryScrollState.targetProgress = initial;
    libraryScrollState.currentProgress = initial;
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${initial.toFixed(4)})`;
    }
    const initialZone = resolveZoneIndex(initial);
    libraryScrollState.activeZoneIndex = initialZone;
    onZoneChange(initialZone);

    return () => {
      motionQuery.removeEventListener("change", handleMotionChange);
      trigger.kill();
    };
  }, [onZoneChange, progressFillRef, scrollTrackRef]);

  return null;
}
