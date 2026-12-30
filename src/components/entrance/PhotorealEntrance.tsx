"use client";

import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useCallback, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import styles from "./PhotorealEntrance.module.css";
import { PhotorealEntranceScene } from "./PhotorealEntranceScene";

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  { threshold: 0, code: "01", label: "Exterior Portico", heading: "THE INFINITE", accent: "LIBRARY." },
  { threshold: 0.24, code: "02", label: "Ceremonial Doors", heading: "PUBLISH", accent: "KNOWLEDGE." },
  { threshold: 0.5, code: "03", label: "Sunlit Marble Atrium", heading: "INSPIRE", accent: "INNOVATION." },
  { threshold: 0.78, code: "04", label: "Emerging Volumes", heading: "BOOK AUTHOR", accent: "Entrance Prototype" },
] as const;

function resolveChapter(progress: number): number {
  let idx = 0;
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (progress >= CHAPTERS[i].threshold) idx = i;
  }
  return idx;
}

export function PhotorealEntrance() {
  const smoothScroll = useSmoothScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const glCleanupRef = useRef<(() => void) | null>(null);

  const [mounted, setMounted] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [webglState, setWebglState] = useState<"ready" | "lost" | "unsupported">("ready");

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));

    const mobileMq = window.matchMedia("(max-width: 767px)");
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncFlags = () => {
      setIsMobile(mobileMq.matches);
      setReducedMotion(motionMq.matches);
    };
    const onVisibility = () => setIsPageVisible(!document.hidden);

    syncFlags();
    mobileMq.addEventListener("change", syncFlags);
    motionMq.addEventListener("change", syncFlags);
    document.addEventListener("visibilitychange", onVisibility);

    try {
      const c = document.createElement("canvas");
      if (!window.WebGLRenderingContext || (!c.getContext("webgl2") && !c.getContext("webgl"))) {
        window.requestAnimationFrame(() => setWebglState("unsupported"));
      }
    } catch {
      window.requestAnimationFrame(() => setWebglState("unsupported"));
    }

    return () => {
      window.cancelAnimationFrame(id);
      mobileMq.removeEventListener("change", syncFlags);
      motionMq.removeEventListener("change", syncFlags);
      document.removeEventListener("visibilitychange", onVisibility);
      glCleanupRef.current?.();
      glCleanupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let lastChapter = -1;
    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = Math.min(1, Math.max(0, self.progress));
        targetProgressRef.current = p;
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        const ch = resolveChapter(p);
        if (ch !== lastChapter) {
          lastChapter = ch;
          setChapterIndex(ch);
        }
      },
    });

    return () => st.kill();
  }, []);

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointerRef.current.y = (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    const onLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const scrollToFraction = useCallback(
    (fraction: number, duration = 5.8) => {
      const track = trackRef.current;
      if (!track) return;
      const maxY = Math.max(0, track.scrollHeight - window.innerHeight);
      const y = Math.round(maxY * fraction);
      if (smoothScroll) {
        smoothScroll.scrollTo(y, { duration });
      } else {
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    },
    [smoothScroll],
  );

  const handlePlayEntrance = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (currentProgressRef.current > 0.85) {
      if (smoothScroll) {
        smoothScroll.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
      targetProgressRef.current = 0;
      currentProgressRef.current = 0;
      window.requestAnimationFrame(() => scrollToFraction(1, 5.8));
      return;
    }
    scrollToFraction(1, 5.8);
  }, [scrollToFraction, smoothScroll]);

  const chapter = CHAPTERS[chapterIndex] ?? CHAPTERS[0];

  return (
    <div className={styles.root}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <span className={styles.brandWord}>Book Author</span>
          <span className={styles.brandSub}>The Infinite Library · Entrance Prototype</span>
        </div>

        <div className={styles.controls}>
          <button
            type="button"
            className={styles.btnGhost}
            onClick={() => scrollToFraction(0, 2.2)}
          >
            Exterior
          </button>
          <button
            type="button"
            className={styles.btnPrimary}
            onClick={handlePlayEntrance}
          >
            Play Entrance
          </button>
        </div>
      </header>

      <div className={styles.viewport}>
        {!mounted ? (
          <div className={styles.loading}>Loading CC0 Architectural Assets…</div>
        ) : webglState !== "ready" ? (
          <div className={styles.fallback} role="status">
            <div className={styles.fallbackCard}>
              <p className={styles.eyebrow}>Photorealistic Entrance Prototype</p>
              <h1 className={styles.title}>The Infinite Library</h1>
              <p>
                {webglState === "lost"
                  ? "WebGL rendering context was lost. Click below to reload the entrance."
                  : "WebGL is not supported on this device."}
              </p>
              {webglState === "lost" ? (
                <button
                  type="button"
                  className={styles.btnPrimary}
                  style={{ marginTop: 16 }}
                  onClick={() => setWebglState("ready")}
                >
                  Restore 3D Scene
                </button>
              ) : null}
            </div>
          </div>
        ) : (
          <Canvas
            shadows={!isMobile ? "percentage" : false}
            dpr={isMobile ? [1, 1.35] : [1, 2]}
            frameloop={isPageVisible ? "always" : "never"}
            camera={{ position: [0, 2.55, 13.6], fov: isMobile ? 56 : 46, near: 0.2, far: 90 }}
            gl={{
              antialias: !isMobile,
              powerPreference: "high-performance",
              alpha: false,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setWebglState("lost");
              };
              const onRestored = () => setWebglState("ready");
              canvas.addEventListener("webglcontextlost", onLost);
              canvas.addEventListener("webglcontextrestored", onRestored);
              glCleanupRef.current?.();
              glCleanupRef.current = () => {
                canvas.removeEventListener("webglcontextlost", onLost);
                canvas.removeEventListener("webglcontextrestored", onRestored);
              };
            }}
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            <PhotorealEntranceScene
              targetProgressRef={targetProgressRef}
              currentProgressRef={currentProgressRef}
              pointerRef={pointerRef}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
            />
          </Canvas>
        )}
      </div>

      <div className={styles.vignette} aria-hidden="true" />

      <div className={styles.bottomHud}>
        <div className={styles.caption}>
          <p className={styles.eyebrow}>
            {chapter.code} / 04 · {chapter.label} · Scroll or Play Entrance
          </p>
          <h1 className={styles.title}>
            {chapter.heading}{" "}
            <span className={styles.titleItalic}>{chapter.accent}</span>
          </h1>
        </div>

        <div className={styles.progressPill}>
          <span className={styles.chapterText}>{chapter.code} / 04</span>
          <div className={styles.progressTrack} aria-hidden="true">
            <div ref={progressFillRef} className={styles.progressFill} />
          </div>
          <span className={styles.chapterText}>CC0 PBR</span>
        </div>
      </div>

      <div ref={trackRef} className={styles.scrollTrack} aria-hidden="true" />
    </div>
  );
}
