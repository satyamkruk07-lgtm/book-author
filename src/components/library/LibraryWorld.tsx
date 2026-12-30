"use client";

import dynamic from "next/dynamic";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import {
  FLOATING_GALLERY_VOLUMES,
  LIBRARY_SUBJECTS,
  LIBRARY_ZONES,
  PROPOSAL_CHECKLIST,
  libraryScrollState,
  type LibraryBookVolume,
  type LibrarySubject,
} from "./library-data";
import { LibraryNavigation } from "./LibraryNavigation";
import { LibraryWorldController } from "./LibraryWorldController";
import styles from "./LibraryWorld.module.css";
import { ScrollProgress } from "./ScrollProgress";

const DynamicLibraryCanvas = dynamic(
  () => import("./LibraryCanvas").then((mod) => mod.LibraryCanvas),
  {
    ssr: false,
    loading: () => (
      <div className={styles.canvasLoading}>
        Entering the Grand Library…
      </div>
    ),
  },
);

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return true;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl2") || canvas.getContext("webgl")),
    );
  } catch {
    return false;
  }
}

export function LibraryWorld() {
  const smoothScroll = useSmoothScroll();
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);
  const proposalCloseRef = useRef<HTMLButtonElement>(null);

  const [webglState, setWebglState] = useState<
    "ready" | "unsupported" | "lost"
  >("ready");
  const [isMobile, setIsMobile] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const [activeZoneIndex, setActiveZoneIndex] = useState(0);
  const [selectedSubject, setSelectedSubject] = useState<LibrarySubject | null>(
    null,
  );
  const [selectedVolume, setSelectedVolume] =
    useState<LibraryBookVolume | null>(null);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; visible: boolean }>({
    text: "",
    visible: false,
  });

  const showToast = useCallback((text: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ text, visible: true });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  // Client environment checks (WebGL support, mobile breakpoint, tab visibility)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const syncMobile = () => setIsMobile(mq.matches);
    syncMobile();
    mq.addEventListener("change", syncMobile);

    const onVisibility = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", onVisibility);

    if (!detectWebGLSupport()) {
      const id = window.requestAnimationFrame(() =>
        setWebglState("unsupported"),
      );
      return () => {
        window.cancelAnimationFrame(id);
        mq.removeEventListener("change", syncMobile);
        document.removeEventListener("visibilitychange", onVisibility);
      };
    }

    return () => {
      mq.removeEventListener("change", syncMobile);
      document.removeEventListener("visibilitychange", onVisibility);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
    };
  }, []);

  // Pointer parallax feeder (writes to mutable ref — zero React renders!)
  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (libraryScrollState.reducedMotion) return;
      libraryScrollState.pointerX =
        (event.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      libraryScrollState.pointerY =
        (event.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    const onPointerLeave = () => {
      libraryScrollState.pointerX = 0;
      libraryScrollState.pointerY = 0;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const handleNavigateProgress = useCallback(
    (progress: number) => {
      const track = scrollTrackRef.current;
      if (!track) return;
      setSelectedVolume(null);
      setSelectedSubject(null);
      const maxScroll = Math.max(0, track.scrollHeight - window.innerHeight);
      const targetY = Math.round(maxScroll * Math.min(1, Math.max(0, progress)));
      if (smoothScroll) {
        smoothScroll.scrollTo(targetY, { duration: 1.45 });
      } else {
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    },
    [smoothScroll],
  );

  const handleZoneChange = useCallback((zoneIndex: number) => {
    setActiveZoneIndex(zoneIndex);
    if (zoneIndex !== 1) setSelectedSubject(null);
    if (zoneIndex !== 2) setSelectedVolume(null);
  }, []);

  const handleSelectSubject = useCallback(
    (subject: LibrarySubject) => {
      setSelectedVolume(null);
      setSelectedSubject((prev) => (prev?.id === subject.id ? null : subject));
      if (activeZoneIndex !== 1) {
        handleNavigateProgress(LIBRARY_ZONES[1].anchorProgress);
      }
    },
    [activeZoneIndex, handleNavigateProgress],
  );

  const handleSelectVolume = useCallback(
    (volume: LibraryBookVolume) => {
      setSelectedSubject(null);
      setSelectedVolume((prev) => (prev?.id === volume.id ? null : volume));
      if (activeZoneIndex !== 2) {
        handleNavigateProgress(LIBRARY_ZONES[2].anchorProgress);
      }
    },
    [activeZoneIndex, handleNavigateProgress],
  );

  const handleOpenProposal = useCallback(() => {
    setProposalOpen(true);
    smoothScroll?.pause();
  }, [smoothScroll]);

  const handleCloseProposal = useCallback(() => {
    setProposalOpen(false);
    smoothScroll?.resume();
  }, [smoothScroll]);

  useEffect(() => {
    if (!proposalOpen) return;
    proposalCloseRef.current?.focus({ preventScroll: true });
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") handleCloseProposal();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleCloseProposal, proposalOpen]);

  const handleRootKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape") return;
    if (proposalOpen) handleCloseProposal();
    else if (selectedVolume) setSelectedVolume(null);
    else if (selectedSubject) setSelectedSubject(null);
  };

  return (
    <div
      id="top"
      className={styles.worldRoot}
      onKeyDown={handleRootKeyDown}
    >
      {/* Fixed Navigation */}
      <LibraryNavigation
        activeZoneIndex={activeZoneIndex}
        onNavigateProgress={handleNavigateProgress}
        onOpenProposal={handleOpenProposal}
        onPlannedNotice={(label, zone) =>
          showToast(`${label} opens in ${zone} (planned milestone).`)
        }
      />

      {/* Scroll-to-Camera Synchronizer (Zero per-frame React state) */}
      <LibraryWorldController
        scrollTrackRef={scrollTrackRef}
        progressFillRef={progressFillRef}
        onZoneChange={handleZoneChange}
      />

      {/* ONE Persistent R3F 3D Canvas (with Non-WebGL / Context-Loss Fallback) */}
      <div className={styles.canvasViewport} aria-hidden={webglState === "ready"}>
        {webglState === "ready" ? (
          <DynamicLibraryCanvas
            isMobile={isMobile}
            isPageVisible={isPageVisible}
            selectedVolumeId={selectedVolume?.id ?? null}
            selectedSubjectId={selectedSubject?.id ?? null}
            onSelectVolume={handleSelectVolume}
            onSelectSubject={handleSelectSubject}
            onContextLost={() => setWebglState("lost")}
            onContextRestored={() => setWebglState("ready")}
            onClearSelection={() => {
              setSelectedVolume(null);
              setSelectedSubject(null);
            }}
          />
        ) : (
          <div className={styles.fallbackView} role="status">
            <div className={styles.fallbackCard}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Accessible Editorial View</span>
              </p>
              <h1 className={styles.entranceTitle}>
                PUBLISH KNOWLEDGE.
                <span className={styles.entranceAccent}>
                  INSPIRE INNOVATION.
                </span>
              </h1>
              <p className={styles.entranceDesc}>
                {webglState === "lost"
                  ? "The 3D library rendering context was interrupted. You can reload the library world or continue browsing below."
                  : "WebGL is unavailable on this device. You can still explore all seven academic disciplines and preview volumes."}
              </p>
              {webglState === "lost" ? (
                <div className={styles.entranceActions}>
                  <button
                    type="button"
                    className={styles.ctaPrimary}
                    onClick={() => setWebglState("ready")}
                  >
                    Restore 3D Library
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>

      {/* Subtle vignette for text legibility */}
      <div className={styles.vignette} aria-hidden="true" />

      {/* Semantic HTML Zone Overlays synchronized to the 3D World */}
      <div className={styles.zoneOverlayLayer}>
        {/* ZONE 01 — Grand Library Entrance */}
        <section
          aria-label="Zone 01: Grand Library Entrance"
          className={`${styles.entranceOverlay} ${
            activeZoneIndex !== 0 ? styles.overlayHidden : ""
          }`}
          inert={activeZoneIndex !== 0 ? true : undefined}
        >
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>
              Zone 01 · Grand Library Entrance
              <span className={styles.desktopOnlyInline}> · Scroll to Explore</span>
            </span>
          </p>
          <h1 className={styles.entranceTitle}>
            PUBLISH KNOWLEDGE.
            <span className={styles.entranceAccent}>INSPIRE INNOVATION.</span>
          </h1>
          <p className={styles.entranceDesc}>
            Empowering researchers, academicians and authors to share knowledge
            that inspires innovation.
          </p>
          <div className={styles.entranceActions}>
            <button
              type="button"
              className={styles.ctaPrimary}
              onClick={() =>
                handleNavigateProgress(LIBRARY_ZONES[1].anchorProgress)
              }
            >
              Enter Research Gallery
            </button>
            <button
              type="button"
              className={styles.ctaSecondary}
              onClick={handleOpenProposal}
            >
              Submit Book Proposal
            </button>
          </div>
        </section>

        {/* ZONE 02 — Research Gallery */}
        <section
          aria-label="Zone 02: Research Gallery"
          className={`${styles.researchOverlay} ${
            activeZoneIndex !== 1 ? styles.overlayHidden : ""
          }`}
          inert={activeZoneIndex !== 1 ? true : undefined}
        >
          <div className={styles.zoneHeadingBlock}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Zone 02 · Seven Academic Disciplines</span>
            </p>
            <h2 className={styles.zoneTitle}>Research Gallery</h2>
            <p className={styles.zoneDesc}>
              Select any discipline pedestal in the 3D hall or below to inspect
              its scholarly scope.
            </p>
          </div>

          <div>
            <div
              className={styles.subjectRail}
              role="group"
              aria-label="Academic subject areas"
            >
              {LIBRARY_SUBJECTS.map((subject) => {
                const isActive = selectedSubject?.id === subject.id;
                return (
                  <button
                    key={subject.id}
                    type="button"
                    className={`${styles.subjectChip} ${
                      isActive ? styles.subjectChipActive : ""
                    }`}
                    aria-pressed={isActive}
                    onClick={() => handleSelectSubject(subject)}
                  >
                    {subject.shortLabel}
                  </button>
                );
              })}
            </div>

            {selectedSubject ? (
              <div className={styles.subjectCard} role="region" aria-live="polite">
                <p className={styles.subjectCardMeta}>
                  {selectedSubject.focusAreas}
                </p>
                <h3 className={styles.subjectCardTitle}>
                  {selectedSubject.name}
                </h3>
                <p className={styles.subjectCardBody}>
                  {selectedSubject.summary}
                </p>
              </div>
            ) : null}
          </div>
        </section>

        {/* ZONE 03 — Floating Book Gallery */}
        <section
          aria-label="Zone 03: Floating Book Gallery"
          className={`${styles.galleryOverlay} ${
            activeZoneIndex !== 2 ? styles.overlayHidden : ""
          }`}
          inert={activeZoneIndex !== 2 ? true : undefined}
        >
          <div
            className={`${styles.zoneHeadingBlock} ${
              selectedVolume ? styles.zoneHeadingDim : ""
            }`}
          >
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Zone 03 · Illustrative Preview Volumes</span>
            </p>
            <h2 className={styles.zoneTitle}>Floating Book Gallery</h2>
            <p className={styles.zoneDesc}>
              Click any floating hardcover volume to move closer and inspect its
              preview card. Official titles will follow approved records.
            </p>
          </div>

          <div
            className={styles.galleryControls}
            role="group"
            aria-label="Select floating preview volume"
          >
            {FLOATING_GALLERY_VOLUMES.map((volume) => {
              const isActive = selectedVolume?.id === volume.id;
              return (
                <button
                  key={volume.id}
                  type="button"
                  className={`${styles.bookChip} ${
                    isActive ? styles.bookChipActive : ""
                  }`}
                  aria-pressed={isActive}
                  onClick={() => handleSelectVolume(volume)}
                >
                  {volume.title}
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* Zone 03 Book Inspection Panel */}
      {selectedVolume ? (
        <aside
          className={styles.inspectPanel}
          aria-label={`${selectedVolume.title} preview details`}
          data-lenis-prevent=""
        >
          <button
            type="button"
            className={styles.panelClose}
            aria-label="Close volume preview panel"
            onClick={() => setSelectedVolume(null)}
          >
            ×
          </button>
          <p className={styles.panelEyebrow}>
            {selectedVolume.volumeLabel} · Illustrative Preview
          </p>
          <h2 className={styles.panelTitle}>{selectedVolume.title}</h2>
          <p className={styles.panelMeta}>
            {selectedVolume.discipline} · {selectedVolume.binding}
          </p>
          <p className={styles.panelBody}>{selectedVolume.summary}</p>
          <ul className={styles.panelList}>
            {selectedVolume.editorialScope.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className={styles.panelNotice}>
            Illustrative preview volume — not a published or forthcoming BOOK
            AUTHOR title.
          </p>
          <button
            type="button"
            className={styles.ctaPrimary}
            style={{ width: "100%" }}
            onClick={handleOpenProposal}
          >
            Submit Book Proposal
          </button>
        </aside>
      ) : null}

      {/* Fixed Scroll Progress Rail */}
      <ScrollProgress
        activeZoneIndex={activeZoneIndex}
        progressRef={progressFillRef}
        onJumpToZone={handleNavigateProgress}
      />

      {/* Proposal Preview Dialog (No Supabase / DB wiring yet) */}
      {proposalOpen ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Submit a book proposal preview"
          onClick={(event) => {
            if (event.target === event.currentTarget) handleCloseProposal();
          }}
        >
          <div className={styles.modalCard} data-lenis-prevent="">
            <button
              ref={proposalCloseRef}
              type="button"
              className={styles.modalClose}
              aria-label="Close proposal dialog"
              onClick={handleCloseProposal}
            >
              ×
            </button>
            <p className={styles.modalEyebrow}>Zone 06 Preview · Manuscript Room</p>
            <h2 className={styles.modalTitle}>Submit a Book Proposal</h2>
            <p className={styles.modalBody}>
              BOOK AUTHOR welcomes scholarly monograph, edited volume, and
              reference-work proposals. Prepare the following details for
              editorial review:
            </p>
            <ul className={styles.modalChecklist}>
              {PROPOSAL_CHECKLIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.modalNotice}>
              The full Manuscript Room and Supabase-backed submission form are
              planned for Zone 06. No database writes occur in this milestone.
            </p>
          </div>
        </div>
      ) : null}

      {/* Ephemeral Toast */}
      <div
        className={`${styles.toast} ${toast.visible ? styles.toastVisible : ""}`}
        role="status"
        aria-live="polite"
      >
        {toast.text}
      </div>

      {/* Continuous Scrollable Track (Lenis primary owner -> GSAP ScrollTrigger) */}
      <div
        ref={scrollTrackRef}
        className={styles.scrollTrack}
        aria-hidden="true"
      />
    </div>
  );
}
