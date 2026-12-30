import { SampleCoverArt } from "@/components/ui/SampleCoverArt";
import { EditorialHeading } from "@/src/components/sections/EditorialHeading";
import {
  BOOKSHELF_PREVIEW_NOTICE,
  SAMPLE_SHOWCASE_VOLUMES,
} from "@/lib/catalog/sample-catalog";

const PALETTE_SWATCHES = [
  { name: "Ivory", token: "--ivory", hex: "#f6f1e7", className: "bg-ivory border-rule-strong" },
  { name: "Parchment", token: "--parchment", hex: "#e4d8c3", className: "bg-parchment border-rule-strong" },
  { name: "Charcoal", token: "--ink", hex: "#1e1b17", className: "bg-ink border-ink" },
  { name: "Bronze", token: "--bronze", hex: "#8c6a43", className: "bg-bronze border-bronze" },
  { name: "Antique Gold", token: "--gold", hex: "#b6945b", className: "bg-gold border-gold" },
  { name: "Obsidian", token: "--obsidian", hex: "#211d18", className: "bg-obsidian border-obsidian" },
] as const;

const PHASE_STATUS = [
  { phase: "Phase 1", label: "Foundation, typography, tokens, smooth scroll, catalog types", state: "Complete" },
  { phase: "Phase 2 · M1", label: "Branded Editorial Heading (GSAP ScrollTrigger + CSS Module)", state: "Complete (Verify)" },
  { phase: "Phase 3", label: "Adapted Book Showcase (React + CSS Modules)", state: "Pending Review" },
  { phase: "Phase 4", label: "Adapted Monograph Filmstrip (Filmstrip only)", state: "Pending Review" },
  { phase: "Phase 5", label: "Community BookshelfScene (@designcodeio/threeui)", state: "Pending Review" },
  { phase: "Phase 6", label: "Page assembly, credits & performance audit", state: "Pending Review" },
] as const;

export default function Home() {
  return (
    <div className="min-h-screen bg-ivory text-ink">
      <header className="border-b border-rule px-6 py-5 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-xl font-medium tracking-[-0.02em] sm:text-2xl">
              BOOK AUTHOR
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted sm:inline">
              Academic Publishing House
            </span>
          </div>
          <span className="rounded-full border border-rule-strong bg-paper px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-bronze-deep">
            Phase 2 · Milestone 1
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-24 px-6 py-16 sm:px-10 sm:py-24 lg:px-16">
        {/* Display EditorialHeading specimen (left, ivory, bottom rule) */}
        <section aria-label="Editorial heading display specimen">
          <EditorialHeading
            as="h1"
            size="display"
            align="left"
            theme="ivory"
            rule="bottom"
            eyebrow="Design System & Editorial Specimen"
            catalogTag="Milestone 01 · Folio"
            title={[
              { text: "Enduring scholarship," },
              { text: "presented with restraint.", italic: true, accent: true },
            ]}
            subtitle="Newsreader optical display serif, balanced against Inter prose and Geist Mono catalog notation."
            description="Phase 2, Milestone 1 introduces the reusable EditorialHeading component with scoped CSS Modules, subtle GSAP ScrollTrigger reveals, bronze accent hairlines, and full reduced-motion accessibility."
          />
        </section>

        {/* Centered below-the-fold EditorialHeading specimen */}
        <section aria-label="Centered editorial heading specimen">
          <EditorialHeading
            as="h2"
            size="section"
            align="center"
            theme="ivory"
            rule="both"
            eyebrow="Archival Catalogue"
            catalogTag="Variant · Center"
            title={[
              { text: "Curated Monographs" },
              { text: "& Critical Editions", italic: true },
            ]}
            description="A centered section header demonstrating ScrollTrigger reveal timing, balanced multi-line composition, and symmetric bronze accent hairlines."
          />
        </section>

        {/* Obsidian dark surface specimen */}
        <section
          aria-label="Obsidian editorial heading specimen"
          className="rounded-sm bg-obsidian px-6 py-14 sm:px-12 sm:py-16 lg:px-16"
        >
          <EditorialHeading
            as="h2"
            size="compact"
            align="left"
            theme="obsidian"
            rule="bottom"
            eyebrow="Dark Reading Room Theme"
            catalogTag="Variant · Obsidian"
            title={[
              { text: "Prepared for archival", },
              { text: "showcase surfaces.", italic: true, accent: true },
            ]}
            subtitle="High-contrast cream ink paired with antique gold rules."
            description="Validates theme-token switching without global CSS selectors or duplicated markup."
          />
        </section>

        {/* Typography specimen */}
        <section className="space-y-8 border-t border-rule pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-medium tracking-[-0.015em]">
              Typography System
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Self-hosted via next/font/google
            </span>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="space-y-3 border-t border-rule-strong pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                Headings · Newsreader
              </p>
              <p className="font-serif text-3xl leading-[1.1] tracking-[-0.02em]">
                Monographs &amp; <em className="italic">Critical Editions</em>
              </p>
            </div>
            <div className="space-y-3 border-t border-rule-strong pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                Body &amp; Nav · Inter
              </p>
              <p className="font-sans text-sm leading-6 text-ink-soft">
                Balanced measure, calm line height, and crisp legibility across
                desktop, tablet, and mobile reading environments.
              </p>
            </div>
            <div className="space-y-3 border-t border-rule-strong pt-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                Metadata · Geist Mono
              </p>
              <p className="font-mono text-xs leading-6 tracking-[0.06em] text-ink-soft">
                SERIES I · FOLIO 04 · 2:3 HARDCOVER
                <br />
                SAMPLE SPECIMEN · NO HOTLINKS
              </p>
            </div>
          </div>
        </section>

        {/* Color tokens */}
        <section className="space-y-8 border-t border-rule pt-12">
          <h2 className="font-serif text-2xl font-medium tracking-[-0.015em]">
            Editorial Palette
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {PALETTE_SWATCHES.map((swatch) => (
              <div key={swatch.token} className="space-y-2.5">
                <div
                  className={`h-20 w-full rounded-sm border ${swatch.className}`}
                />
                <div className="space-y-0.5">
                  <p className="text-sm font-medium text-ink">{swatch.name}</p>
                  <p className="font-mono text-[11px] text-ink-muted">
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Sample cover specimens */}
        <section className="space-y-8 border-t border-rule pt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-medium tracking-[-0.015em]">
              Temporary Sample Covers (2:3)
            </h2>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
              Inline SVG · Zero external assets
            </span>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {SAMPLE_SHOWCASE_VOLUMES.map((volume) => (
              <figure key={volume.id} className="space-y-3">
                <div className="shadow-[0_18px_36px_-18px_rgba(30,27,23,0.45)]">
                  <SampleCoverArt volume={volume} />
                </div>
                <figcaption className="space-y-0.5">
                  <p className="font-serif text-lg leading-tight text-ink">
                    {volume.title}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
                    {volume.seriesLabel} · {volume.bindingLabel}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="max-w-3xl border-l-2 border-bronze pl-4 text-sm leading-6 text-ink-muted">
            {BOOKSHELF_PREVIEW_NOTICE.label}: {BOOKSHELF_PREVIEW_NOTICE.summary}
          </p>
        </section>

        {/* Phase checklist */}
        <section className="space-y-6 border-t border-rule pt-12">
          <h2 className="font-serif text-2xl font-medium tracking-[-0.015em]">
            Implementation Roadmap
          </h2>
          <ul className="divide-y divide-rule border-y border-rule">
            {PHASE_STATUS.map((item) => (
              <li
                key={item.phase}
                className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm"
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-bronze">
                    {item.phase}
                  </span>
                  <span className="text-ink-soft">{item.label}</span>
                </div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-[0.16em] ${
                    item.state === "Complete"
                      ? "text-bronze-deep font-medium"
                      : "text-ink-muted"
                  }`}
                >
                  {item.state}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="border-t border-rule px-6 py-8 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.08em] text-ink-muted">
          <span>BOOK AUTHOR · Phase 1 Foundation</span>
          <span>Ashen Press excluded · Supabase untouched · No external hotlinks</span>
        </div>
      </footer>
    </div>
  );
}
