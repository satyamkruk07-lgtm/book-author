export type LibraryZoneId = "entrance" | "research" | "gallery";

export type LibraryZone = {
  id: LibraryZoneId;
  index: number;
  code: string;
  label: string;
  shortLabel: string;
  /** Scroll progress range [start, end] inside active 3-zone track (0..1). */
  range: readonly [number, number];
  /** Target scroll progress when clicking a nav link or zone pip. */
  anchorProgress: number;
};

export type LibrarySubjectId =
  | "engineering"
  | "computer-science"
  | "sciences"
  | "agriculture"
  | "management"
  | "humanities"
  | "healthcare";

export type LibrarySubject = {
  id: LibrarySubjectId;
  name: string;
  shortLabel: string;
  summary: string;
  focusAreas: string;
  position: readonly [number, number, number];
  side: "left" | "right";
  cloth: string;
  foil: string;
  accent: string;
  motif: "arch" | "grid" | "compass" | "column" | "meridian" | "folios";
};

export type LibraryBookVolume = {
  id: string;
  volumeLabel: string;
  title: string;
  subtitle: string;
  discipline: string;
  binding: string;
  summary: string;
  editorialScope: readonly string[];
  /** Position in the semicircular rotunda apse (Zone 03). */
  position: readonly [number, number, number];
  /** Resting Y rotation facing toward the approaching visitor. */
  rotationY: number;
  cloth: string;
  clothDeep: string;
  foil: string;
  muted: string;
  motif: "arch" | "grid" | "compass" | "column" | "meridian" | "folios";
  isPreviewPlaceholder: true;
};

export type LibraryNavItem = {
  label: string;
  zoneId?: LibraryZoneId;
  targetProgress?: number;
  status: "active" | "proposal" | "planned";
  plannedZone?: string;
};

/**
 * Shared mutable scroll state read directly inside R3F useFrame.
 * Updating these properties NEVER triggers React re-renders.
 */
export const libraryScrollState = {
  targetProgress: 0,
  currentProgress: 0,
  pointerX: 0,
  pointerY: 0,
  activeZoneIndex: 0,
  reducedMotion: false,
  selectedVolumeId: null as string | null,
  selectedSubjectId: null as string | null,
};

export const LIBRARY_ZONES: readonly LibraryZone[] = [
  {
    id: "entrance",
    index: 0,
    code: "01",
    label: "Grand Library Entrance",
    shortLabel: "Entrance",
    range: [0, 0.34],
    anchorProgress: 0,
  },
  {
    id: "research",
    index: 1,
    code: "02",
    label: "Research Gallery",
    shortLabel: "Research",
    range: [0.34, 0.68],
    anchorProgress: 0.38,
  },
  {
    id: "gallery",
    index: 2,
    code: "03",
    label: "Floating Book Gallery",
    shortLabel: "Book Gallery",
    range: [0.68, 1],
    anchorProgress: 0.94,
  },
];

/**
 * Catmull-Rom camera trajectory control points across Zones 01 -> 02 -> 03.
 */
export const CAMERA_POS_WAYPOINTS: readonly (readonly [number, number, number])[] = [
  [0, 3.05, 10.6],
  [0.32, 2.75, -1.2],
  [-0.55, 2.55, -13.5],
  [0.55, 2.5, -25.2],
  [0.0, 2.75, -35.8],
  [0.0, 2.48, -41.4],
  [0.0, 2.28, -44.2],
];

export const CAMERA_LOOK_WAYPOINTS: readonly (readonly [number, number, number])[] = [
  [0, 2.45, -10],
  [-0.15, 2.15, -19],
  [0.45, 1.85, -28.5],
  [-0.35, 1.85, -39.5],
  [0.0, 2.2, -49.5],
  [0.0, 2.05, -51.2],
  [0.0, 2.0, -51.8],
];

/**
 * Seven requested academic subject collections placed along Zone 02.
 */
export const LIBRARY_SUBJECTS: readonly LibrarySubject[] = [
  {
    id: "engineering",
    name: "Engineering",
    shortLabel: "Engineering",
    summary:
      "Structural, mechanical, electrical, and systems scholarship presented with clear notation and technical rigor.",
    focusAreas: "Systems · Materials · Energy",
    position: [-4.15, 0, -16.5],
    side: "left",
    cloth: "#25313d",
    foil: "#d8c39b",
    accent: "#b6945b",
    motif: "grid",
  },
  {
    id: "computer-science",
    name: "Computer Science",
    shortLabel: "Comp. Science",
    summary:
      "Foundational algorithms, software architecture, artificial intelligence, and computational theory.",
    focusAreas: "Computing · AI · Architecture",
    position: [4.15, 0, -19.2],
    side: "right",
    cloth: "#1e2736",
    foil: "#e2cfa6",
    accent: "#d4ba89",
    motif: "meridian",
  },
  {
    id: "sciences",
    name: "Sciences",
    shortLabel: "Sciences",
    summary:
      "Empirical research monographs spanning physics, chemistry, biology, and interdisciplinary natural sciences.",
    focusAreas: "Physics · Chemistry · Earth",
    position: [-4.15, 0, -22.2],
    side: "left",
    cloth: "#2b3932",
    foil: "#dfd1b4",
    accent: "#b6945b",
    motif: "compass",
  },
  {
    id: "agriculture",
    name: "Agriculture",
    shortLabel: "Agriculture",
    summary:
      "Sustainable agronomy, soil science, food systems, and ecological stewardship for contemporary research.",
    focusAreas: "Agronomy · Ecology · Food",
    position: [4.15, 0, -25.0],
    side: "right",
    cloth: "#3b422d",
    foil: "#e4d5b3",
    accent: "#b6945b",
    motif: "folios",
  },
  {
    id: "management",
    name: "Management",
    shortLabel: "Management",
    summary:
      "Institutional strategy, organizational behavior, finance, and evidence-led leadership studies.",
    focusAreas: "Strategy · Economics · Policy",
    position: [-4.15, 0, -27.9],
    side: "left",
    cloth: "#4b3526",
    foil: "#e7d4b1",
    accent: "#d4ba89",
    motif: "column",
  },
  {
    id: "humanities",
    name: "Humanities",
    shortLabel: "Humanities",
    summary:
      "Archival criticism, history, philosophy, language, and cultural studies shaped with editorial precision.",
    focusAreas: "History · Literature · Philosophy",
    position: [4.15, 0, -30.7],
    side: "right",
    cloth: "#542c24",
    foil: "#ecdcc0",
    accent: "#d4ba89",
    motif: "arch",
  },
  {
    id: "healthcare",
    name: "Healthcare",
    shortLabel: "Healthcare",
    summary:
      "Clinical inquiry, public health policy, biomedical ethics, and translational medical scholarship.",
    focusAreas: "Public Health · Medicine · Ethics",
    position: [-4.15, 0, -33.2],
    side: "left",
    cloth: "#2a3c3c",
    foil: "#e5d5b6",
    accent: "#b6945b",
    motif: "meridian",
  },
];

/**
 * Five clearly labeled illustrative hardcover volumes floating in Zone 03.
 * Zero fabricated published titles, ISBNs, reviews, or author names.
 */
export const FLOATING_GALLERY_VOLUMES: readonly LibraryBookVolume[] = [
  {
    id: "preview-vol-01",
    volumeLabel: "Preview · I",
    title: "Engineering Foundations",
    subtitle: "Illustrative Volume",
    discipline: "Engineering & Systems",
    binding: "Slate navy cloth · antique gold foil",
    summary:
      "Illustrative preview specimen representing future peer-reviewed engineering monographs and technical reference editions. Official catalogue records will replace this placeholder upon publication.",
    editorialScope: [
      "Prepared for approved 2:3 hardcover cover artwork",
      "Supports mathematical notation and diagram typesetting",
      "Ready for future Supabase catalogue synchronization",
    ],
    position: [-3.95, 2.05, -49.1],
    rotationY: 0.44,
    cloth: "#22303c",
    clothDeep: "#141c24",
    foil: "#dfd0af",
    muted: "#adb5ba",
    motif: "grid",
    isPreviewPlaceholder: true,
  },
  {
    id: "preview-vol-02",
    volumeLabel: "Preview · II",
    title: "Computational Inquiry",
    subtitle: "Illustrative Volume",
    discipline: "Computer Science",
    binding: "Deep indigo cloth · muted gold foil",
    summary:
      "Illustrative preview specimen representing monographs in computing, algorithms, and applied artificial intelligence. Not a published or contracted BOOK AUTHOR title.",
    editorialScope: [
      "Clear algorithmic pseudocode & figure plate layout",
      "Metadata-ready for DOI & academic indexing",
      "Placeholder title pending official catalogue data",
    ],
    position: [-2.0, 2.28, -50.6],
    rotationY: 0.22,
    cloth: "#242437",
    clothDeep: "#161622",
    foil: "#e6d6b5",
    muted: "#b5b2c2",
    motif: "meridian",
    isPreviewPlaceholder: true,
  },
  {
    id: "preview-vol-03",
    volumeLabel: "Preview · III",
    title: "Archival Scholarship",
    subtitle: "Illustrative Centerpiece",
    discipline: "Humanities & Sciences",
    binding: "Oxblood buckram · bronze-gold foil",
    summary:
      "Centerpiece preview volume inside the Grand Rotunda demonstrating tactile hardcover binding, ivory page-block rendering, gilt stamping, and interactive camera inspection.",
    editorialScope: [
      "Flagship clothbound display proportion (2:3)",
      "Reserved for approved institutional edition details",
      "Zero external URLs or third-party artwork",
    ],
    position: [0.0, 2.48, -51.25],
    rotationY: 0.0,
    cloth: "#5c2e22",
    clothDeep: "#361a13",
    foil: "#f0e1c4",
    muted: "#d6bea0",
    motif: "arch",
    isPreviewPlaceholder: true,
  },
  {
    id: "preview-vol-04",
    volumeLabel: "Preview · IV",
    title: "Sustainable Systems",
    subtitle: "Illustrative Volume",
    discipline: "Agriculture & Ecology",
    binding: "Forest olive cloth · warm gold foil",
    summary:
      "Illustrative preview specimen representing research volumes across sustainable agriculture, environmental science, and resource stewardship.",
    editorialScope: [
      "Field-study photography & chart plate readiness",
      "Standardized academic bibliography formatting",
      "Placeholder record pending approved client PDF",
    ],
    position: [2.0, 2.28, -50.6],
    rotationY: -0.22,
    cloth: "#313e2c",
    clothDeep: "#1e261b",
    foil: "#e5d5b4",
    muted: "#b4bdab",
    motif: "folios",
    isPreviewPlaceholder: true,
  },
  {
    id: "preview-vol-05",
    volumeLabel: "Preview · V",
    title: "Health & Governance",
    subtitle: "Illustrative Volume",
    discipline: "Healthcare & Management",
    binding: "Dark walnut cloth · antique gold foil",
    summary:
      "Illustrative preview specimen representing interdisciplinary works in public health, biomedical ethics, policy, and organizational leadership.",
    editorialScope: [
      "Structured policy brief & executive summary sections",
      "Peer-review & publication-ethics metadata hooks",
      "Placeholder record — not a published title",
    ],
    position: [3.95, 2.05, -49.1],
    rotationY: -0.44,
    cloth: "#433124",
    clothDeep: "#291d15",
    foil: "#e8d5b2",
    muted: "#c2b098",
    motif: "compass",
    isPreviewPlaceholder: true,
  },
];

export const LIBRARY_NAV_ITEMS: readonly LibraryNavItem[] = [
  { label: "Home", zoneId: "entrance", targetProgress: 0, status: "active" },
  { label: "About", status: "planned", plannedZone: "Zone 04 · Editorial Hall" },
  { label: "Research", zoneId: "research", targetProgress: 0.38, status: "active" },
  { label: "Publications", zoneId: "gallery", targetProgress: 0.94, status: "active" },
  { label: "Our Team", status: "planned", plannedZone: "Zone 04 · Editorial Hall" },
  { label: "Publish With Us", status: "proposal" },
  { label: "Call for Chapters", status: "planned", plannedZone: "Zone 06 · Manuscript Room" },
  { label: "Ethics", status: "planned", plannedZone: "Zone 07 · Ethics Archive" },
  { label: "Author Resources", status: "planned", plannedZone: "Zone 06 · Manuscript Room" },
  { label: "Contact", status: "planned", plannedZone: "Zone 08 · Reading Lounge" },
];

export const PROPOSAL_CHECKLIST = [
  "Working title and tentative subtitle",
  "Academic discipline and target scholarly readership",
  "Concise abstract (250–400 words) and annotated chapter outline",
  "Estimated word count, figures/tables, and delivery schedule",
  "Author or editor affiliation and brief scholarly biography",
] as const;

export function resolveZoneIndex(progress: number): number {
  if (progress >= LIBRARY_ZONES[2].range[0]) return 2;
  if (progress >= LIBRARY_ZONES[1].range[0]) return 1;
  return 0;
}
