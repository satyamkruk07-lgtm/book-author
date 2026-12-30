"use client";

import { RotateCcw, RotateCw, X } from "lucide-react";
import {
  ABOUT_CONTENT,
  ADVISORY_COMMITTEES_INFO,
  CHAPTER_CALLS_CONTENT,
  CONTACT_CHANNELS,
  EDITORIAL_TEAM,
  ETHICS_ARCHIVE_CONTENT,
  FOOTER_META,
  GALLERY_PREVIEW_VOLUMES,
  MANAGEMENT_LEADERSHIP,
  PUBLISH_WITH_US_CONTENT,
  PUBLISHING_CHAMBERS,
  PUBLISHING_HOUSE_META,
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
      {/* ZONE 01 — Home Introduction */}
      {zone.id === "entrance" ? (
        <section className={styles.heroCard} aria-label="Home Introduction">
          <p className={styles.eyebrow}>
            01 / 10 · {PUBLISHING_HOUSE_META.tagline}
          </p>
          <h1 className={styles.heroTitle}>
            {PUBLISHING_HOUSE_META.heroHeading}{" "}
            <span className={styles.italicAccent}>{PUBLISHING_HOUSE_META.heroAccent}</span>
          </h1>
          <p className={styles.heroCopy}>{PUBLISHING_HOUSE_META.homeIntro}</p>
          <p className={styles.metaNote}>
            <strong>What we publish:</strong> {PUBLISHING_HOUSE_META.whatWePublish}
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

      {/* ZONE 02 — About Us, Vision, Mission & Founder's Message */}
      {zone.id === "atrium" ? (
        <section className={styles.wideCard} aria-label="About Us">
          <p className={styles.eyebrow}>02 / 10 · About Us &amp; Why Publish With Us</p>
          <h2 className={styles.cardTitle}>
            About Us, Vision &amp;{" "}
            <span className={styles.italicAccent}>Founder&apos;s Message</span>
          </h2>
          <p className={styles.cardCopy}>{ABOUT_CONTENT.intro}</p>
          <div className={styles.miniGrid}>
            <div className={styles.miniBlock}>
              <strong>Our Vision</strong>
              <span>{ABOUT_CONTENT.vision}</span>
            </div>
            <div className={styles.miniBlock}>
              <strong>Our Mission</strong>
              <span>{ABOUT_CONTENT.mission}</span>
            </div>
            <div className={styles.miniBlock}>
              <strong>{ABOUT_CONTENT.founderSignoff}</strong>
              <span>{ABOUT_CONTENT.foundersMessageQuote}</span>
            </div>
          </div>
        </section>
      ) : null}

      {/* ZONE 03 — Eight Academic Subject Areas */}
      {zone.id === "research" ? (
        <section className={styles.wideCard} aria-label="Books and Subject Areas">
          <p className={styles.eyebrow}>03 / 10 · Books and Subject Areas</p>
          <h2 className={styles.cardTitle}>Eight Interconnected Academic Wings</h2>
          <div className={styles.pillRow} role="tablist" aria-label="Academic subject areas">
            {RESEARCH_WINGS.map((w) => (
              <button
                key={w.id}
                type="button"
                role="tab"
                aria-selected={selectedWing?.id === w.id}
                className={selectedWing?.id === w.id ? styles.pillActive : styles.pill}
                onClick={() => onSelectWing(selectedWing?.id === w.id ? null : w.id)}
              >
                {w.code} · {w.shortLabel}
              </button>
            ))}
          </div>
          {selectedWing ? (
            <div className={styles.selectedInfo}>
              <strong>{selectedWing.name}</strong>
              <p>Examples of topics: {selectedWing.topics}.</p>
            </div>
          ) : (
            <p className={styles.hintText}>
              Select any subject wing above or click a floating volume inside the colonnade to inspect its scope.
            </p>
          )}
        </section>
      ) : null}

      {/* ZONE 04 — Floating Book Gallery (Compact dock so all 5 books remain unobstructed!) */}
      {zone.id === "gallery" ? (
        <section className={styles.compactGalleryCard} aria-label="Featured Publications">
          <p className={styles.eyebrow}>04 / 10 · Featured Publications · Illustrative Previews</p>
          <h2 className={styles.cardTitleCompact}>Floating Book Exhibition</h2>
          <p className={styles.compactCopy}>
            {PUBLISHING_HOUSE_META.featuredPublicationsNote}
          </p>
          <div className={styles.pillRow}>
            {GALLERY_PREVIEW_VOLUMES.map((v) => (
              <button
                key={v.id}
                type="button"
                className={selectedVolume?.id === v.id ? styles.pillActive : styles.pill}
                onClick={() => onSelectVolume(v.id)}
              >
                {v.volumeLabel} · {v.title}
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {/* ZONE 05 — Management Leadership, Complete Editorial Team & Advisory Committees */}
      {zone.id === "editorial" ? (
        <section className={styles.wideCard} aria-label="Our Management and Editorial Team">
          <p className={styles.eyebrow}>05 / 10 · Our Team &amp; Committees</p>
          <h2 className={styles.cardTitle}>
            Management Leadership, Editorial Team &amp; Committees
          </h2>
          <div className={styles.editorialGrid} data-lenis-prevent="true">
            {MANAGEMENT_LEADERSHIP.map((m) => (
              <article key={m.id} className={styles.profileSlot}>
                <span className={styles.statusChip}>
                  {m.status === "proposed" ? "Proposed Designation" : "Founder"}
                </span>
                <h3>{m.name}</h3>
                <p><strong>{m.role}</strong></p>
                <small>{m.affiliation}</small>
                {m.bio ? <p className={styles.bioExcerpt}>{m.bio}</p> : null}
              </article>
            ))}
            {EDITORIAL_TEAM.map((m) => (
              <article key={m.id} className={styles.profileSlot}>
                <span className={styles.statusChip}>Proposed Designation</span>
                <h3>{m.name}</h3>
                <p><strong>{m.role}</strong></p>
                <small>{m.affiliation}</small>
              </article>
            ))}
            <article className={styles.profileSlot}>
              <span className={styles.statusChip}>Proposed Governance</span>
              <h3>Advisory and Review Committees</h3>
              <p>{ADVISORY_COMMITTEES_INFO.summary}</p>
            </article>
          </div>
        </section>
      ) : null}

      {/* ZONE 06 — Seven Publishing Stages */}
      {zone.id === "chambers" ? (
        <section className={styles.contentCard} aria-label="Our Publishing Process">
          <p className={styles.eyebrow}>
            06 / 10 · Stage {activeChamber.number} of 07 · Our Publishing Process
          </p>
          <h2 className={styles.cardTitle}>{activeChamber.title}</h2>
          <p className={styles.cardCopy}>{activeChamber.expectation}</p>
          <ul className={styles.checkList}>
            {activeChamber.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className={styles.pillRow}>
            {PUBLISHING_CHAMBERS.map((ch, idx) => (
              <button
                key={ch.id}
                type="button"
                className={activeChamberIndex === idx ? styles.pillActive : styles.pill}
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

      {/* ZONE 07 — Publish With Us, Author Services & Author Guidelines */}
      {zone.id === "manuscript" ? (
        <section className={styles.wideCard} aria-label="Publish With Us and Author Services">
          <p className={styles.eyebrow}>07 / 10 · Publish With Us · Author Services &amp; Guidelines</p>
          <h2 className={styles.cardTitle}>Manuscript Studio &amp; Author Services</h2>
          <p className={styles.cardCopy}>{PUBLISH_WITH_US_CONTENT.intro}</p>
          <div className={styles.editorialGrid} data-lenis-prevent="true">
            <div className={styles.profileSlot}>
              <span className={styles.statusChip}>Author Services</span>
              <ul className={styles.checkList}>
                {PUBLISH_WITH_US_CONTENT.authorServices.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className={styles.profileSlot}>
              <span className={styles.statusChip}>What to Submit</span>
              <ul className={styles.checkList}>
                {PUBLISH_WITH_US_CONTENT.whatToSubmit.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div className={styles.profileSlot}>
              <span className={styles.statusChip}>Author Guidelines &amp; Policies</span>
              <p>{PUBLISH_WITH_US_CONTENT.authorGuidelines}</p>
            </div>
          </div>
          <div className={styles.ctaRow} style={{ marginTop: 10 }}>
            <button type="button" className={styles.btnPrimary} onClick={onOpenProposal}>
              Submit Book Proposal
            </button>
            <button
              type="button"
              className={styles.btnGhost}
              onClick={() => onJumpToProgress(0.92)}
            >
              Publication Ethics &amp; FAQs
            </button>
          </div>
        </section>
      ) : null}

      {/* ZONE 08 — Call for Book Chapters */}
      {zone.id === "chapters" ? (
        <section className={styles.contentCard} aria-label="Call for Book Chapters">
          <p className={styles.eyebrow}>08 / 10 · Call for Book Chapters</p>
          <h2 className={styles.cardTitle}>Call for Book Chapters</h2>
          <p className={styles.cardCopy}>{CHAPTER_CALLS_CONTENT.intro}</p>
          <div className={styles.emptyCallBox}>
            <strong>{CHAPTER_CALLS_CONTENT.emptyState}</strong>
            <p>
              View Open Calls displays only formally approved active calls.
            </p>
          </div>
        </section>
      ) : null}

      {/* ZONE 09 — Publication Ethics & All Five FAQs */}
      {zone.id === "ethics" ? (
        <section className={styles.wideCard} aria-label="Publication Ethics and FAQs">
          <p className={styles.eyebrow}>09 / 10 · Publication Ethics &amp; Frequently Asked Questions</p>
          <h2 className={styles.cardTitle}>Publication Ethics &amp; FAQs</h2>
          <p className={styles.cardCopy}>{ETHICS_ARCHIVE_CONTENT.policyLead}</p>
          <div className={styles.ethicsGrid} data-lenis-prevent="true">
            {ETHICS_ARCHIVE_CONTENT.policies.map((s) => (
              <article key={s.id} className={styles.profileSlot}>
                <span className={styles.statusChip}>{s.code} · Policy</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
            {ETHICS_ARCHIVE_CONTENT.faqs.map((faq, idx) => (
              <article key={faq.id} className={styles.profileSlot}>
                <span className={styles.statusChip}>FAQ 0{idx + 1}</span>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* ZONE 10 — Grand Reading Lounge & Contact (Compact dock so reading table & windows stay visible!) */}
      {zone.id === "lounge" ? (
        <section className={styles.compactLoungeCard} aria-label="Contact Us">
          <p className={styles.eyebrow}>10 / 10 · Contact Us · Grand Reading Lounge</p>
          <h2 className={styles.cardTitleCompact}>
            Every Great Idea Deserves{" "}
            <span className={styles.italicAccent}>To Be Published.</span>
          </h2>
          <div className={styles.contactGridCompact}>
            {CONTACT_CHANNELS.map((c) => (
              <div key={c.id} className={styles.miniBlockCompact}>
                <strong>{c.label}</strong>
                <span>{c.placeholder}</span>
              </div>
            ))}
          </div>
          <div className={styles.ctaRow}>
            <button type="button" className={styles.btnPrimary} onClick={onOpenContact}>
              Contact Enquiries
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
          <p className={styles.footerLine}>
            {FOOTER_META.copyright} · {FOOTER_META.links.join(" · ")}
          </p>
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
