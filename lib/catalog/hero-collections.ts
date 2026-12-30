import type { BookPalette, CoverMotif } from "./types";

export type HeroCollectionScopeItem = {
  title: string;
  body: string;
};

export type HeroBookCollection = {
  id: "humanities" | "sciences" | "society";
  kicker: string;
  coverTitle: string;
  coverSubtitle: string;
  coverFooter: string;
  title: string;
  discipline: string;
  formatLabel: string;
  overview: string;
  scopeNotes: readonly HeroCollectionScopeItem[];
  proposalPrompt: string;
  illustrativeNotice: string;
  coverMotif: CoverMotif;
  palette: BookPalette;
  isIllustrativePreview: true;
};

/**
 * Three illustrative academic subject collections for the BOOK AUTHOR
 * Cinematic Book Hero preview.
 *
 * These are NOT published titles, NOT forthcoming contracts, and contain zero
 * fabricated author names, ISBNs, reviews, or external third-party media URLs.
 */
export const HERO_SUBJECT_COLLECTIONS: readonly HeroBookCollection[] = [
  {
    id: "humanities",
    kicker: "Collection · I",
    coverTitle: "Humanities\n& Archives",
    coverSubtitle: "Textual & Historical Inquiry",
    coverFooter: "Illustrative · Subject Area",
    title: "Humanities & Archival Studies",
    discipline: "Literature · History · Visual Culture",
    formatLabel: "Illustrative Preview",
    overview:
      "An illustrative subject collection representing peer-reviewed monographs, annotated primary sources, and critical essays in historical, literary, and cultural scholarship.",
    scopeNotes: [
      {
        title: "Monographs & Critical Editions",
        body: "Long-form interpretive studies and carefully edited archival manuscripts prepared for academic libraries and readers.",
      },
      {
        title: "Editorial & Peer-Review Standards",
        body: "Structured developmental editing, scholarly citation hygiene, and rigorous editorial review prior to typesetting.",
      },
      {
        title: "Hardcover & Digital Production",
        body: "Reserved for approved 2:3 clothbound cover plates, archival typography, and accessible digital reading editions.",
      },
    ],
    proposalPrompt:
      "Submit a working title, disciplinary scope, concise abstract, annotated chapter outline, and expected manuscript length for editorial consideration.",
    illustrativeNotice:
      "Illustrative subject collection preview — not a published or contracted BOOK AUTHOR title. Final catalogue entries will be loaded from approved records.",
    coverMotif: "arch",
    palette: {
      cloth: "#2c261f",
      clothDeep: "#1b1713",
      foil: "#d9c296",
      inkMuted: "#bca886",
      pageEdge: "#e8dcc5",
    },
    isIllustrativePreview: true,
  },
  {
    id: "sciences",
    kicker: "Collection · II",
    coverTitle: "Sciences &\nResearch",
    coverSubtitle: "Empirical & Applied Scholarship",
    coverFooter: "Illustrative · Subject Area",
    title: "Sciences & Applied Research",
    discipline: "Natural Sciences · Computing · Engineering",
    formatLabel: "Illustrative Preview",
    overview:
      "An illustrative centerpiece collection representing rigorous reference works, methodological handbooks, and interdisciplinary research syntheses advancing innovation across scientific domains.",
    scopeNotes: [
      {
        title: "Research Syntheses & Handbooks",
        body: "Foundational references uniting theoretical frameworks, empirical findings, and reproducible computational or laboratory methods.",
      },
      {
        title: "Figures, Notation & Data Clarity",
        body: "Clean mathematical typesetting, structured tables, and high-resolution technical diagrams reviewed for scholarly precision.",
      },
      {
        title: "Open Discoverability",
        body: "Designed to accommodate future metadata indexing, institutional access workflows, and verified citation exports.",
      },
    ],
    proposalPrompt:
      "Outline the core research question, intended academic readership, key figures or datasets required, and proposed review timeline.",
    illustrativeNotice:
      "Illustrative subject collection preview — not a published or contracted BOOK AUTHOR title. Final catalogue entries will be loaded from approved records.",
    coverMotif: "meridian",
    palette: {
      cloth: "#5a3124",
      clothDeep: "#391e15",
      foil: "#efe0c4",
      inkMuted: "#d5bea0",
      pageEdge: "#ede1cc",
    },
    isIllustrativePreview: true,
  },
  {
    id: "society",
    kicker: "Collection · III",
    coverTitle: "Philosophy,\nLaw & Society",
    coverSubtitle: "Ethics, Governance & Thought",
    coverFooter: "Illustrative · Subject Area",
    title: "Philosophy, Law & Society",
    discipline: "Ethics · Public Policy · Social Theory",
    formatLabel: "Illustrative Preview",
    overview:
      "An illustrative subject collection representing analytical works on governance, jurisprudence, ethics, and contemporary institutions shaping global civic life.",
    scopeNotes: [
      {
        title: "Interdisciplinary Perspectives",
        body: "Dialogue across philosophy, legal scholarship, economics, and sociology addressing durable societal questions.",
      },
      {
        title: "Argumentative Clarity",
        body: "Copyediting tailored to nuanced normative reasoning, structured bibliographies, and clear thematic signposting.",
      },
      {
        title: "Global Academic Reach",
        body: "Prepared for faculty adoption, graduate seminars, research institutes, and thoughtful public scholarship.",
      },
    ],
    proposalPrompt:
      "Include your central thesis, target course or scholarly audience, comparative literature context, and estimated completion date.",
    illustrativeNotice:
      "Illustrative subject collection preview — not a published or contracted BOOK AUTHOR title. Final catalogue entries will be loaded from approved records.",
    coverMotif: "compass",
    palette: {
      cloth: "#333b30",
      clothDeep: "#20261e",
      foil: "#e6d6b5",
      inkMuted: "#c0b89e",
      pageEdge: "#e7dcc5",
    },
    isIllustrativePreview: true,
  },
];

export const PROPOSAL_CHECKLIST = [
  "Working title and tentative subtitle",
  "Subject discipline and target scholarly audience",
  "Concise abstract (250–400 words) and chapter outline",
  "Estimated word count, figures/tables, and delivery schedule",
  "Author or editor affiliation and brief scholarly biography",
] as const;
