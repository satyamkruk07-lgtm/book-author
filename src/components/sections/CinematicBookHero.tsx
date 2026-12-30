"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SampleCoverArt } from "@/components/ui/SampleCoverArt";
import {
  HERO_SUBJECT_COLLECTIONS,
  PROPOSAL_CHECKLIST,
  type HeroBookCollection,
} from "@/lib/catalog/hero-collections";
import styles from "./CinematicBookHero.module.css";

gsap.registerPlugin(useGSAP);

const BOOK_POSITION_CLASSES: Record<HeroBookCollection["id"], string> = {
  humanities: styles.bookLeft,
  sciences: styles.bookCenter,
  society: styles.bookRight,
};

const MOTE_CONFIG = [
  { x: "8%", size: "5px", duration: "13s", delay: "-4s" },
  { x: "20%", size: "3px", duration: "11s", delay: "-1s" },
  { x: "34%", size: "4px", duration: "15s", delay: "-7s" },
  { x: "48%", size: "3px", duration: "12s", delay: "-5s" },
  { x: "62%", size: "5px", duration: "16s", delay: "-9s" },
  { x: "76%", size: "4px", duration: "14s", delay: "-3s" },
  { x: "89%", size: "3px", duration: "12.5s", delay: "-6s" },
] as const;

export type CinematicBookHeroProps = {
  publicationsTargetId?: string;
};

export function CinematicBookHero({
  publicationsTargetId = "publications",
}: CinematicBookHeroProps) {
  const smoothScroll = useSmoothScroll();
  const uid = useId().replace(/:/g, "");
  const menuId = `ba-hero-menu-${uid}`;
  const proposalTitleId = `ba-proposal-title-${uid}`;

  const stageRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const detailScrollRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const proposalCloseRef = useRef<HTMLButtonElement>(null);
  const proposalTriggerRef = useRef<HTMLButtonElement | null>(null);
  const lastSelectedIdRef = useRef<HeroBookCollection["id"] | null>(null);

  const rafRef = useRef<number | null>(null);
  const focusTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const pointerRef = useRef({
    nx: 0,
    ny: 0,
    clientX: -10000,
    clientY: -10000,
  });
  const reducedMotionRef = useRef(false);

  const [selectedId, setSelectedId] = useState<HeroBookCollection["id"] | null>(
    null,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: "",
    visible: false,
  });

  const selectedBook =
    HERO_SUBJECT_COLLECTIONS.find((item) => item.id === selectedId) ?? null;
  const isDetailMode = selectedBook !== null;
  const isSaved = selectedBook ? savedIds.includes(selectedBook.id) : false;

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ message, visible: true });
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  // Track reduced-motion live + cleanup timers/rAF on unmount
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mq.matches;

    const handleMotionChange = (event: MediaQueryListEvent) => {
      reducedMotionRef.current = event.matches;
      if (event.matches && stageRef.current) {
        stageRef.current.style.setProperty("--mx", "0px");
        stageRef.current.style.setProperty("--my", "0px");
        Object.values(cardRefs.current).forEach((el) => {
          if (!el) return;
          el.style.setProperty("--local-x", "0px");
          el.style.setProperty("--local-y", "0px");
          el.style.setProperty("--detail-yaw", "-5deg");
          el.style.setProperty("--detail-pitch", "0deg");
        });
      }
    };

    mq.addEventListener("change", handleMotionChange);
    return () => {
      mq.removeEventListener("change", handleMotionChange);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
        focusTimerRef.current = null;
      }
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
        toastTimerRef.current = null;
      }
    };
  }, []);

  // Subtle GSAP entrance choreography (strictly reduced-motion safe)
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from("[data-hero-eyebrow]", {
          y: 10,
          opacity: 0,
          duration: 0.65,
          clearProps: "transform,opacity",
        })
          .from(
            "[data-hero-line]",
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.88,
              stagger: 0.1,
              clearProps: "transform,opacity",
            },
            0.08,
          )
          .from(
            "[data-hero-desc]",
            {
              y: 14,
              opacity: 0,
              duration: 0.72,
              clearProps: "transform,opacity",
            },
            0.26,
          )
          .from(
            "[data-hero-cta]",
            {
              y: 12,
              opacity: 0,
              duration: 0.64,
              stagger: 0.08,
              clearProps: "transform,opacity",
            },
            0.34,
          );
      });
      return () => mm.revert();
    },
    { scope: stageRef },
  );

  // Scoped pointer parallax (gallery mode) & 3D orbit (detail mode)
  const flushParallax = useCallback(() => {
    rafRef.current = null;
    const stage = stageRef.current;
    if (!stage || reducedMotionRef.current) return;

    const { nx, ny, clientX, clientY } = pointerRef.current;

    if (selectedId) {
      const selectedEl = cardRefs.current[selectedId];
      if (!selectedEl) return;
      const bounds = selectedEl.getBoundingClientRect();
      const centerX = bounds.left + bounds.width / 2;
      const centerY = bounds.top + bounds.height / 2;
      const inStage =
        clientX >= 0 &&
        clientX <= window.innerWidth &&
        clientY >= 0 &&
        clientY <= window.innerHeight;
      const hReach =
        clientX < centerX
          ? Math.max(centerX, 1)
          : Math.max(window.innerWidth - centerX, 1);
      const vReach =
        clientY < centerY
          ? Math.max(centerY, 1)
          : Math.max(window.innerHeight - centerY, 1);
      const vx = inStage
        ? Math.max(-1, Math.min(1, (clientX - centerX) / hReach))
        : -5 / 16;
      const vy = inStage
        ? Math.max(-1, Math.min(1, (clientY - centerY) / vReach))
        : 0;
      selectedEl.style.setProperty("--detail-yaw", `${(vx * 16).toFixed(2)}deg`);
      selectedEl.style.setProperty(
        "--detail-pitch",
        `${(vy * -10).toFixed(2)}deg`,
      );
      return;
    }

    stage.style.setProperty("--mx", `${(nx * 11).toFixed(2)}px`);
    stage.style.setProperty("--my", `${(ny * 8).toFixed(2)}px`);

    HERO_SUBJECT_COLLECTIONS.forEach((book, index) => {
      const el = cardRefs.current[book.id];
      if (!el) return;
      const depth = index === 1 ? 1 : 0.58;
      el.style.setProperty("--local-x", `${(nx * 15 * depth).toFixed(2)}px`);
      el.style.setProperty("--local-y", `${(ny * 9 * depth).toFixed(2)}px`);
    });
  }, [selectedId]);

  const scheduleParallax = useCallback(() => {
    if (rafRef.current === null && !reducedMotionRef.current) {
      rafRef.current = window.requestAnimationFrame(flushParallax);
    }
  }, [flushParallax]);

  const handleSelectBook = useCallback(
    (id: HeroBookCollection["id"]) => {
      if (selectedId) return;
      lastSelectedIdRef.current = id;
      setMenuOpen(false);
      setSelectedId(id);

      const el = cardRefs.current[id];
      if (el) {
        el.style.setProperty("--detail-yaw", "-5deg");
        el.style.setProperty("--detail-pitch", "0deg");
      }

      if (detailScrollRef.current) {
        detailScrollRef.current.scrollTop = 0;
      }

      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
      const delay = reducedMotionRef.current ? 0 : 620;
      focusTimerRef.current = window.setTimeout(() => {
        closeButtonRef.current?.focus({ preventScroll: true });
        focusTimerRef.current = null;
      }, delay);
    },
    [selectedId],
  );

  const handleCloseDetail = useCallback(() => {
    if (!selectedId) return;
    const prevId = lastSelectedIdRef.current ?? selectedId;
    const prevEl = cardRefs.current[prevId];
    if (prevEl) {
      prevEl.style.setProperty("--detail-yaw", "-5deg");
      prevEl.style.setProperty("--detail-pitch", "0deg");
    }
    setSelectedId(null);

    if (focusTimerRef.current !== null) {
      window.clearTimeout(focusTimerRef.current);
    }
    const delay = reducedMotionRef.current ? 0 : 620;
    focusTimerRef.current = window.setTimeout(() => {
      cardRefs.current[prevId]?.focus({ preventScroll: true });
      focusTimerRef.current = null;
    }, delay);
  }, [selectedId]);

  const handleScrollToPublications = useCallback(() => {
    setMenuOpen(false);
    setSelectedId(null);
    if (smoothScroll) {
      smoothScroll.scrollTo(`#${publicationsTargetId}`, { offset: -24 });
      return;
    }
    document
      .getElementById(publicationsTargetId)
      ?.scrollIntoView({ behavior: "smooth" });
  }, [publicationsTargetId, smoothScroll]);

  const handleOpenProposal = useCallback(
    (trigger?: HTMLButtonElement | null) => {
      if (trigger) {
        proposalTriggerRef.current = trigger;
      }
      setMenuOpen(false);
      setProposalOpen(true);
      smoothScroll?.pause();
    },
    [smoothScroll],
  );

  const handleCloseProposal = useCallback(() => {
    setProposalOpen(false);
    smoothScroll?.resume();
    window.requestAnimationFrame(() => {
      proposalTriggerRef.current?.focus({ preventScroll: true });
    });
  }, [smoothScroll]);

  useEffect(() => {
    if (!proposalOpen) return;
    proposalCloseRef.current?.focus({ preventScroll: true });
    const onEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        handleCloseProposal();
      }
    };
    window.addEventListener("keydown", onEscape);
    return () => window.removeEventListener("keydown", onEscape);
  }, [handleCloseProposal, proposalOpen]);

  const handleStageKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key !== "Escape") return;
    if (proposalOpen) {
      handleCloseProposal();
    } else if (menuOpen) {
      setMenuOpen(false);
    } else if (selectedId) {
      handleCloseDetail();
    }
  };

  const handleToggleSave = () => {
    if (!selectedBook) return;
    setSavedIds((prev) => {
      const exists = prev.includes(selectedBook.id);
      showToast(
        exists
          ? "Removed from preview reading list."
          : "Saved to preview reading list (session only).",
      );
      return exists
        ? prev.filter((item) => item !== selectedBook.id)
        : [...prev, selectedBook.id];
    });
  };

  return (
    <section
      ref={stageRef}
      className={styles.stage}
      data-mode={isDetailMode ? "detail" : "gallery"}
      data-menu={menuOpen ? "open" : "closed"}
      aria-label="BOOK AUTHOR cinematic book hero"
      onKeyDown={handleStageKeyDown}
      onPointerMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        pointerRef.current.nx =
          (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
        pointerRef.current.ny =
          (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
        pointerRef.current.clientX = event.clientX;
        pointerRef.current.clientY = event.clientY;
        scheduleParallax();
      }}
      onPointerLeave={() => {
        pointerRef.current = {
          nx: 0,
          ny: 0,
          clientX: -10000,
          clientY: -10000,
        };
        scheduleParallax();
      }}
    >
      {/* Top Navigation */}
      <header className={styles.topbar}>
        <a
          className={styles.brand}
          href="#top"
          aria-label="BOOK AUTHOR home"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            handleCloseDetail();
          }}
        >
          <span className={styles.brandWord}>Book Author</span>
          <span className={styles.brandTag}>Academic Publishing House</span>
        </a>

        <nav className={styles.navActions} aria-label="Hero navigation">
          <a
            className={styles.navLink}
            href={`#${publicationsTargetId}`}
            onClick={(event) => {
              event.preventDefault();
              handleScrollToPublications();
            }}
          >
            Publications
          </a>
          <button
            type="button"
            className={styles.navLink}
            style={{ background: "transparent", border: 0, cursor: "pointer" }}
            onClick={(event) => handleOpenProposal(event.currentTarget)}
          >
            Submit Proposal
          </button>
          <button
            type="button"
            className={styles.iconButton}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={styles.menuGlyph} aria-hidden="true" />
          </button>
        </nav>
      </header>

      {/* Hero Editorial Copy */}
      <div className={styles.heroCopy}>
        <p className={styles.eyebrow} data-hero-eyebrow="">
          <span className={styles.eyebrowDot} aria-hidden="true" />
          <span>Illustrative Subject Collections · Preview</span>
        </p>

        <h1 className={styles.heroHeading}>
          <span className={styles.heroLineMask}>
            <span className={styles.heroLine} data-hero-line="">
              PUBLISH KNOWLEDGE.
            </span>
          </span>
          <span className={styles.heroLineMask}>
            <span
              className={`${styles.heroLine} ${styles.heroLineAccent}`}
              data-hero-line=""
            >
              INSPIRE INNOVATION.
            </span>
          </span>
        </h1>

        <p className={styles.heroDescription} data-hero-desc="">
          Empowering researchers, academicians and authors to share knowledge
          that inspires innovation.
        </p>

        <div className={styles.heroActions}>
          <button
            type="button"
            className={styles.ctaPrimary}
            data-hero-cta=""
            onClick={handleScrollToPublications}
          >
            Explore Publications
          </button>
          <button
            type="button"
            className={styles.ctaSecondary}
            data-hero-cta=""
            onClick={(event) => handleOpenProposal(event.currentTarget)}
          >
            Submit Book Proposal
          </button>
        </div>
      </div>

      {/* Monumental subtle watermark */}
      <p className={styles.heroWord} aria-hidden="true">
        Scholarship
      </p>

      {/* Three 3D Hardcover Books */}
      <div
        className={styles.gallery}
        role="group"
        aria-label="Illustrative academic subject collections"
      >
        {HERO_SUBJECT_COLLECTIONS.map((book) => {
          const isSelected = book.id === selectedId;
          const cardStyle = {
            "--cover-color": book.palette.cloth,
            "--cover-foil": book.palette.foil,
            "--cover-muted": book.palette.inkMuted,
          } as CSSProperties;

          return (
            <button
              key={book.id}
              ref={(node) => {
                cardRefs.current[book.id] = node;
              }}
              type="button"
              style={cardStyle}
              tabIndex={isDetailMode ? -1 : 0}
              aria-label={`Inspect ${book.title} illustrative subject collection`}
              className={[
                styles.bookCard,
                BOOK_POSITION_CLASSES[book.id],
                isSelected ? styles.bookSelected : "",
              ]
                .filter(Boolean)
                .join(" ")}
              onClick={() => handleSelectBook(book.id)}
            >
              <span className={styles.book} aria-hidden="true">
                <span className={styles.bookShadow} />
                <span className={styles.bookBack} />
                <span className={styles.pageBlock} />
                <span className={styles.pageFan}>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
                <span className={styles.frontCover}>
                  <span className={styles.coverArtLayer}>
                    <SampleCoverArt
                      volume={{
                        title: book.title,
                        subtitle: book.coverSubtitle,
                        seriesLabel: book.kicker,
                        volumeNumber: "Preview",
                        discipline: book.discipline,
                        coverMotif: book.coverMotif,
                        palette: book.palette,
                        isSamplePlaceholder: true,
                      }}
                      showText={false}
                    />
                  </span>
                  <span className={styles.coverCopy}>
                    <span className={styles.coverKicker}>{book.kicker}</span>
                    <span className={styles.coverTitle}>{book.coverTitle}</span>
                    <span className={styles.coverSubtitle}>
                      {book.coverSubtitle}
                    </span>
                    <span />
                    <span className={styles.coverFooter}>
                      {book.coverFooter}
                    </span>
                  </span>
                </span>
                <span className={styles.openBadge}>Inspect</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Book Detail Panel */}
      <aside
        className={styles.detailPanel}
        aria-live="polite"
        aria-hidden={!isDetailMode}
        inert={!isDetailMode ? true : undefined}
        data-lenis-prevent=""
      >
        {selectedBook ? (
          <>
            <p className={styles.detailKicker}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>{selectedBook.formatLabel} · {selectedBook.kicker}</span>
            </p>
            <h2 className={styles.detailTitle}>{selectedBook.title}</h2>
            <p className={styles.detailDiscipline}>{selectedBook.discipline}</p>

            <div
              ref={detailScrollRef}
              className={styles.detailScroll}
              tabIndex={0}
              aria-label="Collection scope and editorial overview"
              data-lenis-prevent=""
            >
              <p className={styles.detailDescription}>
                {selectedBook.overview}
              </p>

              <div className={styles.docSection}>
                <p className={styles.docLabel}>Editorial Scope</p>
                <ol className={styles.docSteps}>
                  {selectedBook.scopeNotes.map((note) => (
                    <li key={note.title}>
                      <span className={styles.docStepCopy}>
                        <strong>{note.title}</strong>
                        <span>{note.body}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.docSection}>
                <p className={styles.docLabel}>Proposal Guidance</p>
                <div className={styles.promptBlock}>
                  <p>{selectedBook.proposalPrompt}</p>
                </div>
              </div>

              <div className={styles.docSection}>
                <p className={styles.docLabel}>Preview Notice</p>
                <p className={styles.docNotice}>
                  {selectedBook.illustrativeNotice}
                </p>
              </div>
            </div>

            <div className={styles.bottomDock}>
              <div
                className={styles.metaRow}
                aria-label="Illustrative edition metadata"
              >
                <span className={styles.metaLabel}>
                  Illustrative Subject Preview
                </span>
                <span className={styles.metaYear}>2:3 Hardcover Specimen</span>
              </div>
              <hr className={styles.detailRule} />
              <div
                className={styles.actionRail}
                aria-label="Subject collection actions"
              >
                <button
                  type="button"
                  className={`${styles.pill} ${styles.pillIvory}`}
                  onClick={handleScrollToPublications}
                >
                  Explore Publications
                </button>
                <button
                  type="button"
                  className={styles.pill}
                  onClick={(event) => handleOpenProposal(event.currentTarget)}
                >
                  Submit Proposal
                </button>
                <button
                  type="button"
                  className={`${styles.pill} ${styles.pillIconOnly}`}
                  aria-label={
                    isSaved
                      ? "Remove collection from preview reading list"
                      : "Save collection to preview reading list"
                  }
                  aria-pressed={isSaved}
                  onClick={handleToggleSave}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.8 4.2h10.4v15.6L12 16.6l-5.2 3.2V4.2Z" />
                  </svg>
                </button>
              </div>
            </div>
          </>
        ) : null}
      </aside>

      {/* Close Detail Button */}
      <button
        ref={closeButtonRef}
        type="button"
        className={styles.closeButton}
        aria-label="Close collection detail view"
        aria-hidden={!isDetailMode}
        tabIndex={isDetailMode ? 0 : -1}
        onClick={handleCloseDetail}
      >
        ×
      </button>

      {/* Subtle ambient dust motes in detail view */}
      <div className={styles.moteField} aria-hidden="true">
        {MOTE_CONFIG.map((mote, index) => (
          <span
            key={index}
            className={styles.mote}
            style={
              {
                "--mote-x": mote.x,
                "--mote-size": mote.size,
                "--mote-duration": mote.duration,
                "--mote-delay": mote.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Overlay Navigation Menu */}
      <nav
        id={menuId}
        className={styles.menuLayer}
        aria-label="BOOK AUTHOR menu"
        inert={!menuOpen ? true : undefined}
      >
        <ul className={styles.menuList}>
          <li>
            <button
              type="button"
              className={styles.menuLink}
              onClick={() => {
                setMenuOpen(false);
                handleCloseDetail();
              }}
            >
              Collections
            </button>
          </li>
          <li>
            <button
              type="button"
              className={styles.menuLink}
              onClick={handleScrollToPublications}
            >
              Publications
            </button>
          </li>
          <li>
            <button
              type="button"
              className={styles.menuLink}
              onClick={(event) => handleOpenProposal(event.currentTarget)}
            >
              Submit Proposal
            </button>
          </li>
        </ul>
      </nav>

      {/* Proposal Inquiry Modal (No Supabase / DB wiring yet) */}
      {proposalOpen ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-labelledby={proposalTitleId}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              handleCloseProposal();
            }
          }}
        >
          <div className={styles.modalCard} data-lenis-prevent="">
            <button
              ref={proposalCloseRef}
              type="button"
              className={styles.modalClose}
              aria-label="Close book proposal preview dialog"
              onClick={handleCloseProposal}
            >
              ×
            </button>
            <p className={styles.modalEyebrow}>Book Proposal Preview</p>
            <h2 id={proposalTitleId} className={styles.modalTitle}>
              Submit a Book Proposal
            </h2>
            <p className={styles.modalBody}>
              BOOK AUTHOR welcomes scholarly monograph, edited volume, and
              reference-work proposals from researchers, academicians, and
              authors. When preparing your submission, please organize:
            </p>
            <ul className={styles.modalChecklist}>
              {PROPOSAL_CHECKLIST.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className={styles.modalNotice}>
              Online proposal submission is not connected to a database yet in
              Phase 2. Supabase integration is reserved for a later approved
              phase.
            </p>
          </div>
        </div>
      ) : null}

      {/* Ephemeral Toast */}
      <div
        className={styles.toast}
        data-show={toast.visible ? "true" : "false"}
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>

      <div className={styles.bottomRule} aria-hidden="true" />
    </section>
  );
}
