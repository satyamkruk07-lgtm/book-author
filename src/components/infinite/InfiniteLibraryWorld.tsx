"use client";

import { Canvas } from "@react-three/fiber";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Menu, X } from "lucide-react";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import {
  ABOUT_CONTENT,
  CONTACT_CHANNELS,
  EDITORIAL_TEAM,
  ETHICS_ARCHIVE_CONTENT,
  MANAGEMENT_LEADERSHIP,
  PUBLISHING_CHAMBERS,
  PUBLISHING_HOUSE_META,
  RESEARCH_WINGS,
} from "@/src/lib/infinite-library/content";
import {
  INFINITE_ZONES,
  resolveActiveChamberIndex,
  resolveInfiniteZoneIndex,
  WORLD_NAV_ITEMS,
  worldScrollState,
} from "@/src/lib/infinite-library/world-config";
import { BookProposalForm, ContactEnquiryForm } from "./InfiniteLibraryForms";
import { InfiniteLibraryOverlays } from "./InfiniteLibraryOverlays";
import { InfiniteLibraryScene } from "./InfiniteLibraryScene";
import styles from "./InfiniteLibraryWorld.module.css";

gsap.registerPlugin(ScrollTrigger);

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: ReactNode; children: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function NonWebGLFallback({
  reason,
  onRetry,
  onOpenProposal,
  onOpenContact,
}: {
  reason: string;
  onRetry?: () => void;
  onOpenProposal: () => void;
  onOpenContact: () => void;
}) {
  return (
    <div className={styles.fallbackScroll} role="region" aria-label="Accessible Library Content">
      <div className={styles.fallbackSection}>
        <p className={styles.eyebrow}>Accessible Reading View · {reason}</p>
        <h1 className={styles.heroTitle}>
          Publish Knowledge.{" "}
          <span className={styles.italicAccent}>Inspire Innovation.</span>
        </h1>
        <p className={styles.cardCopy}>
          All ten zones of THE INFINITE LIBRARY remain available below as readable,
          accessible HTML content.
        </p>
        <div className={styles.ctaRow}>
          {onRetry ? (
            <button type="button" className={styles.btnPrimary} onClick={onRetry}>
              Retry 3D View
            </button>
          ) : null}
          <button type="button" className={styles.btnGhost} onClick={onOpenProposal}>
            Submit Book Proposal
          </button>
          <button type="button" className={styles.btnGhost} onClick={onOpenContact}>
            Contact Enquiries
          </button>
        </div>
      </div>

      <section className={styles.fallbackSection}>
        <h2 className={styles.cardTitle}>About Us &amp; Founder&apos;s Message</h2>
        <p className={styles.cardCopy}>{ABOUT_CONTENT.intro}</p>
        <p className={styles.cardCopy}>
          <strong>Vision:</strong> {ABOUT_CONTENT.vision} <strong>Mission:</strong>{" "}
          {ABOUT_CONTENT.mission}
        </p>
        <p className={styles.cardCopy}>
          {ABOUT_CONTENT.foundersMessageQuote} — {ABOUT_CONTENT.founderSignoff}
        </p>
      </section>

      <section className={styles.fallbackSection}>
        <h2 className={styles.cardTitle}>Eight Research Wings</h2>
        <div className={styles.miniGrid}>
          {RESEARCH_WINGS.map((w) => (
            <div key={w.id} className={styles.miniBlock}>
              <strong>{w.name}</strong>
              <span>{w.topics}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.fallbackSection}>
        <h2 className={styles.cardTitle}>Management &amp; Editorial Team</h2>
        <div className={styles.miniGrid}>
          {[...MANAGEMENT_LEADERSHIP, ...EDITORIAL_TEAM].map((m) => (
            <div key={m.id} className={styles.miniBlock}>
              <strong>{m.name}</strong>
              <span>
                {m.role} · {m.affiliation}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.fallbackSection}>
        <h2 className={styles.cardTitle}>Seven Publishing Stages</h2>
        <ol className={styles.checkList}>
          {PUBLISHING_CHAMBERS.map((c) => (
            <li key={c.id}>
              <strong>{c.title}:</strong> {c.expectation}
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.fallbackSection}>
        <h2 className={styles.cardTitle}>Call for Book Chapters</h2>
        <p className={styles.cardCopy}>No open calls at present.</p>
      </section>

      <section className={styles.fallbackSection}>
        <h2 className={styles.cardTitle}>Publication Ethics &amp; FAQs</h2>
        <div className={styles.miniGrid}>
          {ETHICS_ARCHIVE_CONTENT.policies.map((e) => (
            <div key={e.id} className={styles.miniBlock}>
              <strong>{e.title}</strong>
              <span>{e.body}</span>
            </div>
          ))}
        </div>
        <div className={styles.miniGrid}>
          {ETHICS_ARCHIVE_CONTENT.faqs.map((f) => (
            <div key={f.id} className={styles.miniBlock}>
              <strong>{f.question}</strong>
              <span>{f.answer}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.fallbackSection}>
        <h2 className={styles.cardTitle}>{PUBLISHING_HOUSE_META.heroHeading}</h2>
        <div className={styles.contactGrid}>
          {CONTACT_CHANNELS.map((c) => (
            <div key={c.id} className={styles.miniBlock}>
              <strong>{c.label}</strong>
              <span>{c.placeholder}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export function InfiniteLibraryWorld() {
  const smoothScroll = useSmoothScroll();
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const glCleanupRef = useRef<(() => void) | null>(null);

  const [mounted, setMounted] = useState(false);
  const [activeZoneIndex, setActiveZoneIndex] = useState(0);
  const [activeChamberIndex, setActiveChamberIndex] = useState(-1);
  const [selectedWingId, setSelectedWingId] = useState<string | null>(null);
  const [selectedVolumeId, setSelectedVolumeId] = useState<string | null>(null);
  const [volumeSpinAngle, setVolumeSpinAngle] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<"none" | "proposal" | "contact">("none");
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
      worldScrollState.reducedMotion = motionMq.matches;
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

  // Single authoritative scroll -> ScrollTrigger -> refs bridge (Lenis primary owner)
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let lastZone = -1;
    let lastChamber = -2;
    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        const p = Math.min(1, Math.max(0, self.progress));
        targetProgressRef.current = p;
        worldScrollState.targetProgress = p;
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        const z = resolveInfiniteZoneIndex(p);
        if (z !== lastZone) {
          lastZone = z;
          worldScrollState.activeZoneIndex = z;
          setActiveZoneIndex(z);
        }
        const ch = resolveActiveChamberIndex(p);
        if (ch !== lastChamber) {
          lastChamber = ch;
          setActiveChamberIndex(ch);
        }
      },
    });

    return () => st.kill();
  }, []);

  // Subtle pointer parallax tracking (no React state updates)
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      worldScrollState.pointerX = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      worldScrollState.pointerY = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    const onLeave = () => {
      worldScrollState.pointerX = 0;
      worldScrollState.pointerY = 0;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  // Keyboard Escape handling for drawers & modals
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveModal("none");
        setSelectedVolumeId(null);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const jumpToProgress = useCallback(
    (fraction: number) => {
      setMobileMenuOpen(false);
      const track = trackRef.current;
      if (!track) return;
      const maxY = Math.max(0, track.scrollHeight - window.innerHeight);
      const y = Math.round(maxY * Math.min(1, Math.max(0, fraction)));
      if (smoothScroll) {
        smoothScroll.scrollTo(y, { duration: reducedMotion ? 0 : 2.1 });
      } else {
        window.scrollTo({ top: y, behavior: reducedMotion ? "auto" : "smooth" });
      }
    },
    [reducedMotion, smoothScroll],
  );

  const handleSelectVolume = useCallback((id: string | null) => {
    setSelectedVolumeId(id);
    setVolumeSpinAngle(0);
    worldScrollState.selectedVolumeId = id;
  }, []);

  return (
    <div className={styles.root}>
      {/* Top global progress line */}
      <div className={styles.topProgressBar} aria-hidden="true">
        <div ref={progressFillRef} className={styles.topProgressFill} />
      </div>

      {/* Fixed Navigation Bar */}
      <header className={styles.navbar}>
        <button
          type="button"
          className={styles.brandBtn}
          onClick={() => jumpToProgress(0)}
          aria-label="BOOK AUTHOR — Return to Entrance"
        >
          <span className={styles.brandWord}>Book Author</span>
          <span className={styles.brandSub}>The Infinite Library</span>
        </button>

        <nav className={styles.navLinks} aria-label="Primary Library Navigation">
          {WORLD_NAV_ITEMS.map((item) => {
            const active =
              item.label !== "Author Resources" &&
              INFINITE_ZONES[activeZoneIndex]?.id === item.zoneId;
            return (
              <button
                key={item.label}
                type="button"
                className={active ? styles.navLinkActive : styles.navLink}
                onClick={() => jumpToProgress(item.targetProgress)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className={styles.navActions}>
          <button
            type="button"
            className={styles.skipBtn}
            onClick={() => jumpToProgress(0.135)}
          >
            {activeZoneIndex === 0 ? "Skip Intro" : "Explore"}
          </button>
          <button
            type="button"
            className={styles.mobileMenuBtn}
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Accessible mobile navigation drawer */}
      {mobileMenuOpen ? (
        <nav className={styles.mobileDrawer} aria-label="Mobile Library Navigation" data-lenis-prevent="true">
          {WORLD_NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              className={styles.mobileDrawerBtn}
              onClick={() => jumpToProgress(item.targetProgress)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      ) : null}

      {/* Right-hand 10-zone quick-jump rail (hidden cleanly while inspect drawer is open) */}
      <aside
        className={selectedVolumeId ? styles.zoneRailHidden : styles.zoneRail}
        aria-label="Library zone progress"
      >
        {INFINITE_ZONES.map((z) => {
          const isActive = z.index === activeZoneIndex;
          return (
            <button
              key={z.id}
              type="button"
              className={isActive ? styles.railDotBtnActive : styles.railDotBtn}
              onClick={() => jumpToProgress(z.anchorProgress)}
              aria-label={`Jump to ${z.code} ${z.title}`}
            >
              <span className={styles.railLabel}>
                {z.code} · {z.shortLabel}
              </span>
              <span className={isActive ? styles.railPipActive : styles.railPip} />
            </button>
          );
        })}
      </aside>

      {/* ONE Persistent React Three Fiber Canvas OR Complete Accessible Fallback */}
      {webglState !== "ready" ? (
        <NonWebGLFallback
          reason={webglState === "lost" ? "WebGL Context Lost" : "WebGL Unavailable"}
          onRetry={webglState === "lost" ? () => setWebglState("ready") : undefined}
          onOpenProposal={() => setActiveModal("proposal")}
          onOpenContact={() => setActiveModal("contact")}
        />
      ) : (
        <>
          <div className={styles.viewport}>
            {!mounted ? (
              <div className={styles.loading}>Loading The Infinite Library…</div>
            ) : (
              <SceneErrorBoundary
                fallback={
                  <NonWebGLFallback
                    reason="3D Scene Recovery Mode"
                    onOpenProposal={() => setActiveModal("proposal")}
                    onOpenContact={() => setActiveModal("contact")}
                  />
                }
              >
                <Canvas
                  shadows={!isMobile ? "percentage" : false}
                  dpr={isMobile ? [1, 1.35] : [1, 2]}
                  frameloop={isPageVisible ? "always" : "never"}
                  camera={{ position: [0, 2.55, 13.6], fov: isMobile ? 56 : 46, near: 0.2, far: 140 }}
                  gl={{
                    antialias: !isMobile,
                    powerPreference: "high-performance",
                    alpha: false,
                    toneMapping: THREE.ACESFilmicToneMapping,
                    toneMappingExposure: 1.04,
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
                  <InfiniteLibraryScene
                    targetProgressRef={targetProgressRef}
                    currentProgressRef={currentProgressRef}
                    activeZoneIndex={activeZoneIndex}
                    activeChamberIndex={activeChamberIndex}
                    selectedWingId={selectedWingId}
                    selectedVolumeId={selectedVolumeId}
                    volumeSpinAngle={volumeSpinAngle}
                    onSelectWing={(id) => setSelectedWingId(id)}
                    onSelectVolume={(id) => handleSelectVolume(id)}
                    reducedMotion={reducedMotion}
                    isMobile={isMobile}
                  />
                </Canvas>
              </SceneErrorBoundary>
            )}
          </div>

          <div className={styles.vignette} aria-hidden="true" />

          {/* Semantic readable HTML content layer synced to active zone */}
          <InfiniteLibraryOverlays
            activeZoneIndex={activeZoneIndex}
            activeChamberIndex={activeChamberIndex}
            selectedWingId={selectedWingId}
            selectedVolumeId={selectedVolumeId}
            onSelectWing={setSelectedWingId}
            onSelectVolume={handleSelectVolume}
            onRotateVolume={(delta) => setVolumeSpinAngle((a) => a + delta)}
            onJumpToProgress={jumpToProgress}
            onOpenProposal={() => setActiveModal("proposal")}
            onOpenContact={() => setActiveModal("contact")}
          />

          {/* 2800vh authoritative scroll track */}
          <div ref={trackRef} className={styles.scrollTrack} aria-hidden="true" />
        </>
      )}

      {/* Proposal & Contact Modals */}
      {activeModal !== "none" ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={activeModal === "proposal" ? "Book Proposal Submission Form" : "Contact Enquiry Form"}
          onClick={() => setActiveModal("none")}
        >
          <div className={styles.modalCard} onClick={(e) => e.stopPropagation()}>
            <div className={styles.drawerHeader}>
              <div>
                <p className={styles.eyebrow}>
                  {activeModal === "proposal" ? "Manuscript Studio · 20 Fields" : "Grand Reading Lounge"}
                </p>
                <h2 className={styles.cardTitle}>
                  {activeModal === "proposal" ? "Submit a Book Proposal" : "Contact Enquiries"}
                </h2>
              </div>
              <button
                type="button"
                className={styles.iconBtn}
                onClick={() => setActiveModal("none")}
                aria-label="Close modal"
              >
                <X size={18} />
              </button>
            </div>
            {activeModal === "proposal" ? (
              <BookProposalForm onClose={() => setActiveModal("none")} />
            ) : (
              <ContactEnquiryForm onClose={() => setActiveModal("none")} />
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
