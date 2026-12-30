"use client";

import { RotateCcw, RotateCw, X } from "lucide-react";
import {
  AUTHOR_SERVICES_LIST,
  CONTACT_PLACEHOLDER_CHANNELS,
  EDITORIAL_GROUPS,
  ETHICS_SECTIONS,
  GALLERY_PREVIEW_VOLUMES,
  PUBLISHING_CHAMBERS,
  RESEARCH_WINGS,
} from "@/src/lib/infinite-library/content";
import { INFINITE_ZONES } from "@/src/lib/infinite-library/world-config";
import styles from "./InfiniteLibraryWorld.module.css";

export type InfiniteOverlaysProps = {
  activeZoneIndex: number;
  activeChamberIndex: number;
  selectedWingId: string | null;
  selectedVolumeId: string | null;
  onSelectWing: (id: string | null) => void;
  onSelectVolume: (id: string | null) => void;
  onRotateVolume: (delta: number) => void;
  onJumpToProgress: (p: number) => void;
  onOpenProposal: () => void;
  onOpenContact: () => void;
};

export function InfiniteLibraryOverlays({
  activeZoneIndex,
  activeChamberIndex,
  selectedWingId,
  selectedVolumeId,
  onSelectWing,
  onSelectVolume,
  onRotateVolume,
  onJumpToProgress,
  onOpenProposal,
  onOpenContact,
}: InfiniteOverlaysProps) {
  const zone = INFINITE_ZONES[activeZoneIndex] ?? INFINITE_ZONES[0];
  const selectedWing = RESEARCH_WINGS.find((w) => w.id === selectedWingId) ?? null;
  const selectedVolume =
    GALLERY_PREVIEW_VOLUMES.find((v) => v.id === selectedVolumeId) ?? null;
  const activeChamber =
    PUBLISHING_CHAMBERS[Math.max(0, Math.min(6, activeChamberIndex))] ??
    PUBLISHING_CHAMBERS[0];

  return (
    <div className={styles.overlayLayer}>
      {/* Zone-specific readable HTML content */}
      {zone.id === "entrance" ? (
        <section className={styles.heroCard} aria-label="Introduction">
          <p className={styles.eyebrow}>01 / 10 · {zone.eyebrow}</p>
          <h1 className={styles.heroTitle}>
            Publish Knowledge.{" "}
            <span className={styles.italicAccent}>Inspire Innovation.</span>
          </h1>
          <p className={styles.heroCopy}>
            Explore one continuous academic publishing house — from the sunlit portico
            through eight research wings, the floating book gallery, editorial halls,
            and seven publishing chambers.
          </p>
          <div className={styles.ctaRow}>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={() => onJumpToProgress(0.405)}
            >
              Explore Publications
            </button>
            <button
              type="button"
              className={styles.btnGhost}
              onClick={onOpenProposal}
            >
              Submit a Book Proposal
            </button>
            <button
              type="button"
              className={styles.btnText}
              onClick={() => onJumpToProgress(0.855)}
            >
              Call for Book Chapters →
            </button>
          </div>
        </section>
      ) : null}

      {zone.id === "atrium" ? (
        <section className={styles.contentCard} aria-label="About Us">
          <p className={styles.eyebrow}>02 / 10 · {zone.title}</p>
          <h2 className={styles.cardTitle}>
            About Us, Vision &amp;{" "}
            <span className={styles.italicAccent}>Founder&apos;s Message</span>
          </h2>
          <p className={styles.cardCopy}>
            BOOK AUTHOR is conceived as a scholarly publishing house uniting rigorous
            editorial standards with refined bookmaking. Approved Vision, Mission, and
            Founder&apos;s Message copy will populate directly here once the client
            content PDF is supplied.
          </p>
          <div className={styles.miniGrid}>
            <div className={styles.miniBlock}>
              <strong>Vision</strong>
              <span>Awaiting approved client PDF statement</span>
            </div>
            <div className={styles.miniBlock}>
              <strong>Mission</strong>
              <span>Awaiting approved client PDF statement</span>
            </div>
            <div className={styles.miniBlock}>
              <strong>Founder&apos;s Message</strong>
              <span>Unpublished — zero fabricated attribution</span>
            </div>
          </div>
        </section>
      ) : null}

      {zone.id === "research" ? (
        <section className={styles.wideCard} aria-label="Eight Research Wings">
          <div className={styles.cardHeaderRow}>
            <div>
              <p className={styles.eyebrow}>03 / 10 · {zone.title}</p>
              <h2 className={styles.cardTitle}>Eight Interconnected Academic Wings</h2>
            </div>
          </div>
          <div className={styles.pillRow} role="tablist" aria-label="Academic wings">
            {RESEARCH_WINGS.map((w) => (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={selectedWing?.id === w.id}
                className={
                  selectedWing?.id === w.id ? styles.pillActive : styles.pill
                }
                onClick={() => onSelectWing(selectedWing?.id === w.id ? null : w.id)}
              >
                {w.code} · {w.shortLabel}
              </button>
            ))}
          </div>
          {selectedWing ? (
            <div className={styles.selectedInfo}>
              <strong>{selectedWing.name}</strong>
              <p>{selectedWing.summary}</p>
              <span className={styles.metaLine}>{selectedWing.focusLabel}</span>
            </div>
          ) : (
            <p className={styles.hintText}>
              Click any wing button or floating discipline volume inside the colonnade to inspect its scope.
            </p>
          )}
        </section>
      ) : null}

      {zone.id === "gallery" ? (
        <section className={styles.wideCard} aria-label="Floating Book Gallery">
          <p className={styles.eyebrow}>
            04 / 10 · {zone.title} · Illustrative Previews Only
          </p>
          <h2 className={styles.cardTitle}>Floating Book Exhibition</h2>
          <p className={styles.cardCopy}>
            Select any clothbound preview volume below or directly inside the 3D rotunda
            to inspect and rotate it. No fabricated ISBNs, authors, prices, or purchase links.
          </p>
          <div className={styles.pillRow}>
            {GALLERY_PREVIEW_VOLUMES.map((v) => (
              <button
                key={v.id}
                type="button"
                className={
                  selectedVolume?.id === v.id ? styles.pillActive : styles.pill
                }
                onClick={() => onSelectVolume(v.id)}
              >
                {v.volumeLabel} · {v.title}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {zone.id === "editorial" ? (
        <section className={styles.wideCard} aria-label="Editorial Floor">
          <p className={styles.eyebrow}>05 / 10 · {zone.title}</p>
          <h2 className={styles.cardTitle}>Leadership, Editorial Team &amp; Committees</h2>
          <p className={styles.cardCopy}>
            Profile cards below preserve schema slots for exact client-supplied names,
            affiliations, and proposed vs. formally approved designations. Zero fabricated
            names or photographs.
          </p>
          <div className={styles.editorialGrid} data-lenis-prevent="true">
            {EDITORIAL_GROUPS.map((g) => (
              <article key={g.id} className={styles.profileSlot}>
                <span className={styles.statusChip}>{g.statusNote}</span>
                <h3>{g.roleGroup}</h3>
                <p>{g.description}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {zone.id === "chambers" ? (
        <section className={styles.contentCard} aria-label="Seven Publishing Chambers">
          <p className={styles.eyebrow}>
            06 / 10 · Chamber {activeChamber.number} of 07
          </p>
          <h2 className={styles.cardTitle}>{activeChamber.title}</h2>
          <p className={styles.cardCopy}>{activeChamber.summary}</p>
          <ul className={styles.checkList}>
            {activeChamber.keyDeliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className={styles.pillRow}>
            {PUBLISHING_CHAMBERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                className={
                  activeChamberIndex === idx ? styles.pillActive : styles.pill
                }
                onClick={() => {
                  const [s, e] = INFINITE_ZONES[5].range;
                  onJumpToProgress(s + ((idx + 0.5) / 7) * (e - s));
                }}
              >
                {ch.number} · {ch.shortLabel}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {zone.id === "manuscript" ? (
        <section className={styles.contentCard} aria-label="Manuscript Studio">
          <p className={styles.eyebrow}>07 / 10 · {zone.title}</p>
          <h2 className={styles.cardTitle}>Publish With Us &amp; Author Resources</h2>
          <p className={styles.cardCopy}>
            Prepare a complete book proposal covering all 20 client-specified fields —
            including structure, schedule, author biographies, originality, AI use
            disclosure, competing interests, and permissions.
          </p>
          <ul className={styles.checkList}>
            {AUTHOR_SERVICES_LIST.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <div className={styles.ctaRow}>
            <button type="button" className={styles.btnPrimary} onClick={onOpenProposal}>
              Open 20-Field Proposal Form
            </button>
            <button
              type="button"
              className={styles.btnGhost}
              onClick={() => onJumpToProgress(0.92)}
            >
              View Author Guidelines
            </button>
          </div>
        </section>
      ) : null}

      {zone.id === "chapters" ? (
        <section className={styles.contentCard} aria-label="Call for Book Chapters">
          <p className={styles.eyebrow}>08 / 10 · {zone.title}</p>
          <h2 className={styles.cardTitle}>Call for Book Chapters</h2>
          <div className={styles.emptyCallBox}>
            <strong>No open calls at present.</strong>
            <p>
              Only formally approved edited-book chapter calls are published here with
              verified themes, editors, eligibility, requirements, dates, and applicable
              charges.
            </p>
          </div>
        </section>
      ) : null}

      {zone.id === "ethics" ? (
        <section className={styles.wideCard} aria-label="Publication Ethics Archive">
          <p className={styles.eyebrow}>09 / 10 · {zone.title}</p>
          <h2 className={styles.cardTitle}>Ethics, Rights, Guidelines &amp; FAQs</h2>
          <div className={styles.ethicsGrid} data-lenis-prevent="true">
            {ETHICS_SECTIONS.map((s) => (
              <article key={s.id} className={styles.profileSlot}>
                <span className={styles.statusChip}>{s.code}</span>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
                <small>{s.statusNote}</small>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {zone.id === "lounge" ? (
        <section className={styles.wideCard} aria-label="Grand Reading Lounge and Contact">
          <p className={styles.eyebrow}>10 / 10 · {zone.title}</p>
          <h2 className={styles.heroTitle}>
            Every Great Idea Deserves{" "}
            <span className={styles.italicAccent}>To Be Published.</span>
          </h2>
          <div className={styles.contactGrid}>
            {CONTACT_PLACEHOLDER_CHANNELS.map((c) => (
              <div key={c.id} className={styles.miniBlock}>
                <strong>{c.label}</strong>
                <span>{c.value}</span>
              </div>
            ))}
          </div>
          <div className={styles.ctaRow}>
            <button type="button" className={styles.btnPrimary} onClick={onOpenContact}>
              Open Contact Enquiry Form
            </button>
            <button type="button" className={styles.btnGhost} onClick={onOpenProposal}>
              Submit Book Proposal
            </button>
            <button
              type="button"
              className={styles.btnText}
              onClick={() => onJumpToProgress(0)}
            >
              Return to Entrance ↑
            </button>
          </div>
        </section>
      ) : null}

      {/* Floating Book Inspection Drawer */}
      {selectedVolume ? (
        <aside
          className={styles.inspectDrawer}
          role="dialog"
          aria-label={`Inspect ${selectedVolume.title}`}
          data-lenis-prevent="true"
        >
          <div className={styles.drawerHeader}>
            <div>
              <span className={styles.statusChip}>Illustrative Preview</span>
              <h3>{selectedVolume.title}</h3>
              <p className={styles.metaLine}>
                {selectedVolume.discipline} · {selectedVolume.binding}
              </p>
            </div>
            <button
              type="button"
              className={styles.iconBtn}
              onClick={() => onSelectVolume(null)}
              aria-label="Close inspection panel"
            >
              <X size={18} />
            </button>
          </div>
          <p className={styles.cardCopy}>{selectedVolume.summary}</p>
          <ul className={styles.checkList}>
            {selectedVolume.scopeNotes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <div className={styles.ctaRow}>
            <button
              type="button"
              className={styles.btnGhost}
              onClick={() => onRotateVolume(-Math.PI * 0.35)}
            >
              <RotateCcw size={14} /> Rotate Left
            </button>
            <button
              type="button"
              className={styles.btnGhost}
              onClick={() => onRotateVolume(Math.PI * 0.35)}
            >
              <RotateCw size={14} /> Rotate Right
            </button>
            <button
              type="button"
              className={styles.btnText}
              onClick={() => onSelectVolume(null)}
            >
              Return to Gallery
            </button>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
