import type { BookCoverTextureSpec } from "@/src/components/library/library-textures";

export type ResearchWingSpec = {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  side: "left" | "right";
  z: number;
  summary: string;
  focusLabel: string;
  cloth: string;
  foil: string;
  accentLight: string;
  motif: BookCoverTextureSpec["motif"];
};

export type GalleryPreviewVolume = {
  id: string;
  volumeLabel: string;
  title: string;
  subtitle: string;
  discipline: string;
  binding: string;
  summary: string;
  scopeNotes: readonly string[];
  shelfPos: readonly [number, number, number];
  floatPos: readonly [number, number, number];
  rotY: number;
  cover: BookCoverTextureSpec;
  isPreviewPlaceholder: true;
};

export type PublishingChamberSpec = {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  z: number;
  side: "left" | "right";
  lightColor: string;
  summary: string;
  keyDeliverables: readonly string[];
};

export type EditorialGroupPlaceholder = {
  id: string;
  roleGroup: string;
  statusNote: string;
  description: string;
  fieldsExpected: readonly string[];
};

export type EthicsSectionSpec = {
  id: string;
  code: string;
  title: string;
  summary: string;
  statusNote: string;
};

/**
 * Eight required interconnected academic research wings (Zone 03).
 * Neutral discipline descriptions — zero fabricated books or authors.
 */
export const RESEARCH_WINGS: readonly ResearchWingSpec[] = [
  {
    id: "engineering",
    code: "W1",
    name: "Engineering and Technology",
    shortLabel: "Engineering",
    side: "left",
    z: -38.5,
    summary:
      "Dedicated wing for structural, mechanical, electrical, civil, and systems engineering monographs and edited technical volumes.",
    focusLabel: "Systems · Materials · Energy",
    cloth: "#24323f",
    foil: "#e2cfa6",
    accentLight: "#e7b973",
    motif: "grid",
  },
  {
    id: "computer-science",
    code: "W2",
    name: "Computer Science and IT",
    shortLabel: "Comp. Science",
    side: "right",
    z: -42.5,
    summary:
      "Algorithms, software architecture, data systems, cybersecurity, and computational intelligence reference editions.",
    focusLabel: "Computing · AI · Architecture",
    cloth: "#1e2738",
    foil: "#e5d4b0",
    accentLight: "#c8b28d",
    motif: "meridian",
  },
  {
    id: "applied-sciences",
    code: "W3",
    name: "Applied Sciences",
    shortLabel: "Applied Sci.",
    side: "left",
    z: -46.5,
    summary:
      "Empirical research across physics, chemistry, mathematics, materials science, and laboratory methodology.",
    focusLabel: "Physics · Chemistry · Math",
    cloth: "#263a33",
    foil: "#e2d4b5",
    accentLight: "#d8be8c",
    motif: "compass",
  },
  {
    id: "management",
    code: "W4",
    name: "Management and Commerce",
    shortLabel: "Management",
    side: "right",
    z: -50.5,
    summary:
      "Evidence-based studies in organizational strategy, finance, economics, operations, and contemporary commerce.",
    focusLabel: "Strategy · Finance · Policy",
    cloth: "#4c3525",
    foil: "#e8d6b4",
    accentLight: "#e2b574",
    motif: "column",
  },
  {
    id: "agriculture",
    code: "W5",
    name: "Agriculture and Environmental Studies",
    shortLabel: "Agriculture",
    side: "left",
    z: -54.5,
    summary:
      "Agronomy, soil ecology, climate resilience, biodiversity, and sustainable food-systems scholarship.",
    focusLabel: "Agronomy · Ecology · Climate",
    cloth: "#333f2b",
    foil: "#e5d6b6",
    accentLight: "#cbb682",
    motif: "folios",
  },
  {
    id: "humanities",
    code: "W6",
    name: "Humanities and Social Sciences",
    shortLabel: "Humanities",
    side: "right",
    z: -58.5,
    summary:
      "History, philosophy, literature, sociology, education, law, and cultural inquiry edited for enduring readership.",
    focusLabel: "History · Letters · Society",
    cloth: "#542c22",
    foil: "#eddcc0",
    accentLight: "#e6b87f",
    motif: "arch",
  },
  {
    id: "medical",
    code: "W7",
    name: "Medical and Healthcare Sciences",
    shortLabel: "Healthcare",
    side: "left",
    z: -62.5,
    summary:
      "Clinical studies, public health frameworks, biomedical ethics, pharmacy, and translational healthcare research.",
    focusLabel: "Medicine · Public Health · Ethics",
    cloth: "#273d3d",
    foil: "#e6d6b8",
    accentLight: "#d6c39c",
    motif: "meridian",
  },
  {
    id: "interdisciplinary",
    code: "W8",
    name: "Interdisciplinary Studies",
    shortLabel: "Interdisciplinary",
    side: "right",
    z: -66.0,
    summary:
      "Cross-faculty research bridging technology, policy, sustainability, ethics, and emerging scholarly frontiers.",
    focusLabel: "Cross-Domain · Policy · Methods",
    cloth: "#3b2f3d",
    foil: "#e8d8bc",
    accentLight: "#dec094",
    motif: "compass",
  },
];

/**
 * Five clearly labeled illustrative preview volumes inside Zone 04 (Floating Book Gallery).
 * ZERO fabricated published titles, author names, ISBNs, prices, or purchase links.
 */
export const GALLERY_PREVIEW_VOLUMES: readonly GalleryPreviewVolume[] = [
  {
    id: "gallery-preview-01",
    volumeLabel: "Preview · I",
    title: "Technical Monographs",
    subtitle: "Illustrative Preview Only",
    discipline: "Engineering & Computing",
    binding: "Slate buckram · antique gold foil",
    summary:
      "Placeholder hardcover demonstrating 3D cloth binding, gilt stamping, striated page block, and interactive inspection inside the Floating Book Gallery. Not an actual published edition.",
    scopeNotes: [
      "Replaces automatically once approved catalogue records are supplied",
      "No ISBN, price, or purchase link assigned until publication approval",
      "Supports bespoke 2:3 cover plates from local or Supabase Storage",
    ],
    shelfPos: [-7.2, 2.15, -81.0],
    floatPos: [-3.15, 2.25, -80.4],
    rotY: 0.45,
    cover: {
      volumeLabel: "Preview · I",
      title: "Technical Monographs",
      subtitle: "Illustrative Volume",
      discipline: "Engineering & IT",
      cloth: "#22303c",
      clothDeep: "#131b23",
      foil: "#e3cfa6",
      muted: "#b3bac0",
      motif: "grid",
    },
    isPreviewPlaceholder: true,
  },
  {
    id: "gallery-preview-02",
    volumeLabel: "Preview · II",
    title: "Empirical Inquiry",
    subtitle: "Illustrative Preview Only",
    discipline: "Applied Sciences",
    binding: "Forest cloth · muted brass foil",
    summary:
      "Placeholder hardcover representing future peer-reviewed scientific editions and edited symposia. Approved title, editors, and metadata will replace this specimen.",
    scopeNotes: [
      "Prepared for diagram, formula, and reference table typesetting",
      "Clearly labeled as illustrative development content",
      "No fabricated authorship or publication dates",
    ],
    shelfPos: [-4.1, 2.35, -84.2],
    floatPos: [-1.58, 2.48, -81.8],
    rotY: 0.22,
    cover: {
      volumeLabel: "Preview · II",
      title: "Empirical Inquiry",
      subtitle: "Illustrative Volume",
      discipline: "Applied Sciences",
      cloth: "#283a31",
      clothDeep: "#16211c",
      foil: "#e6d6b6",
      muted: "#b0bdb5",
      motif: "compass",
    },
    isPreviewPlaceholder: true,
  },
  {
    id: "gallery-preview-03",
    volumeLabel: "Preview · III",
    title: "Archival Scholarship",
    subtitle: "Illustrative Centerpiece",
    discipline: "Humanities & Interdisciplinary",
    binding: "Oxblood cloth · antique gold foil",
    summary:
      "Centerpiece exhibition specimen illustrating the tactile presentation standard reserved for approved flagship BOOK AUTHOR publications.",
    scopeNotes: [
      "Interactive inspect & 3D rotation showcase",
      "Zero external hotlinks or third-party artwork",
      "Awaiting approved client catalogue records",
    ],
    shelfPos: [0.0, 2.65, -86.2],
    floatPos: [0.0, 2.62, -82.4],
    rotY: 0.0,
    cover: {
      volumeLabel: "Preview · III",
      title: "Archival Scholarship",
      subtitle: "Illustrative Centerpiece",
      discipline: "Humanities & Methods",
      cloth: "#5a2d21",
      clothDeep: "#341912",
      foil: "#f0e1c4",
      muted: "#d8bfa0",
      motif: "arch",
    },
    isPreviewPlaceholder: true,
  },
  {
    id: "gallery-preview-04",
    volumeLabel: "Preview · IV",
    title: "Sustainable Systems",
    subtitle: "Illustrative Preview Only",
    discipline: "Agriculture & Environment",
    binding: "Olive linen · brushed gold foil",
    summary:
      "Illustrative preview representing future scholarly volumes in sustainability, agronomy, and environmental studies. Not a published title.",
    scopeNotes: [
      "Placeholder metadata pending approved client PDF",
      "Ready for Supabase catalogue integration",
      "Gilded page edges & chamfered clothboard construction",
    ],
    shelfPos: [4.1, 2.35, -84.2],
    floatPos: [1.58, 2.48, -81.8],
    rotY: -0.22,
    cover: {
      volumeLabel: "Preview · IV",
      title: "Sustainable Systems",
      subtitle: "Illustrative Volume",
      discipline: "Agriculture & Ecology",
      cloth: "#34402d",
      clothDeep: "#1e261a",
      foil: "#e5d5b3",
      muted: "#b5beac",
      motif: "folios",
    },
    isPreviewPlaceholder: true,
  },
  {
    id: "gallery-preview-05",
    volumeLabel: "Preview · V",
    title: "Health & Governance",
    subtitle: "Illustrative Preview Only",
    discipline: "Healthcare & Management",
    binding: "Walnut cloth · champagne foil",
    summary:
      "Illustrative preview representing interdisciplinary monographs across healthcare policy, biomedical ethics, and institutional leadership.",
    scopeNotes: [
      "Reserved for approved institutional edition details",
      "No unverified ISBN, price, or commercial claim displayed",
      "Supports future digital & print distribution metadata",
    ],
    shelfPos: [7.2, 2.15, -81.0],
    floatPos: [3.15, 2.25, -80.4],
    rotY: -0.45,
    cover: {
      volumeLabel: "Preview · V",
      title: "Health & Governance",
      subtitle: "Illustrative Volume",
      discipline: "Healthcare & Policy",
      cloth: "#443124",
      clothDeep: "#281c14",
      foil: "#e7d5b2",
      muted: "#c2b098",
      motif: "meridian",
    },
    isPreviewPlaceholder: true,
  },
];

/**
 * Seven required publishing process chambers (Zone 06).
 */
export const PUBLISHING_CHAMBERS: readonly PublishingChamberSpec[] = [
  {
    id: "chamber-01",
    number: "01",
    title: "Proposal Submission",
    shortLabel: "Proposal",
    z: -115.0,
    side: "left",
    lightColor: "#ffdca0",
    summary:
      "Authors and volume editors submit a structured proposal outlining scope, readership, distinctive contribution, table of contents, sample material, and disclosures.",
    keyDeliverables: [
      "Book proposal synopsis & chapter outline",
      "Author / editor credentials & disclosures",
      "Estimated schedule & length",
    ],
  },
  {
    id: "chamber-02",
    number: "02",
    title: "Editorial Screening",
    shortLabel: "Screening",
    z: -121.0,
    side: "right",
    lightColor: "#f6cfa0",
    summary:
      "In-house editors evaluate alignment with academic scope, scholarly originality, completeness of documentation, and publication ethics standards.",
    keyDeliverables: [
      "Scope & series fit review",
      "Documentation completeness check",
      "Ethics & originality pre-screen",
    ],
  },
  {
    id: "chamber-03",
    number: "03",
    title: "Expert Assessment",
    shortLabel: "Assessment",
    z: -127.0,
    side: "left",
    lightColor: "#ecd0a6",
    summary:
      "Qualified subject reviewers assess scholarly rigor, methodology, structure, pedagogical or research value, and revision recommendations.",
    keyDeliverables: [
      "Independent peer / expert evaluation",
      "Constructive editorial feedback",
      "Confidential review documentation",
    ],
  },
  {
    id: "chamber-04",
    number: "04",
    title: "Decision and Agreement",
    shortLabel: "Agreement",
    z: -133.0,
    side: "right",
    lightColor: "#f2ca8f",
    summary:
      "Editorial leadership issues a formal decision, confirms any required revisions, and establishes publishing terms, rights, and delivery milestones.",
    keyDeliverables: [
      "Formal acceptance or revision notice",
      "Publishing agreement & rights terms",
      "Confirmed production timetable",
    ],
  },
  {
    id: "chamber-05",
    number: "05",
    title: "Production",
    shortLabel: "Production",
    z: -139.0,
    side: "left",
    lightColor: "#e6c697",
    summary:
      "Accepted manuscripts undergo copyediting, academic typesetting, figure and table formatting, cover design, and structured author proofreading.",
    keyDeliverables: [
      "Copyediting & reference verification",
      "Interior layout & cover design",
      "Author proof review & final sign-off",
    ],
  },
  {
    id: "chamber-06",
    number: "06",
    title: "Publication and Distribution",
    shortLabel: "Publication",
    z: -145.0,
    side: "right",
    lightColor: "#ffe1ad",
    summary:
      "Final approved editions receive official cataloguing metadata and are released across approved print and digital scholarly distribution channels.",
    keyDeliverables: [
      "Final bibliographic record & identifiers",
      "Approved print & digital release",
      "Institutional catalogue listing",
    ],
  },
  {
    id: "chamber-07",
    number: "07",
    title: "After Publication",
    shortLabel: "Post-Pub",
    z: -151.0,
    side: "left",
    lightColor: "#ebd2aa",
    summary:
      "Ongoing stewardship covering post-publication records, corrections or updates where warranted, author correspondence, and archival preservation.",
    keyDeliverables: [
      "Permanent catalogue stewardship",
      "Corrections & complaints handling",
      "Future edition & research follow-up",
    ],
  },
];

/**
 * Editorial Floor group slots (Zone 05) — explicitly marked unpublished until
 * the approved client PDF / Supabase records are provided. ZERO fabricated names.
 */
export const EDITORIAL_GROUPS: readonly EditorialGroupPlaceholder[] = [
  {
    id: "founder",
    roleGroup: "Founder",
    statusNote: "Awaiting approved client record",
    description:
      "Dedicated profile pedestal prepared for the publishing house Founder's approved name, biography, affiliation, and message.",
    fieldsExpected: ["Approved name", "Designation", "Affiliation", "Founder's message"],
  },
  {
    id: "management",
    roleGroup: "Management Leadership",
    statusNote: "Awaiting approved client record",
    description:
      "Structured card grid reserved for leadership members once verified names, affiliations, and formally approved vs. proposed designations are supplied.",
    fieldsExpected: ["Exact supplied names", "Proposed / approved designation", "Institutional affiliation"],
  },
  {
    id: "editorial-team",
    roleGroup: "Editorial Team",
    statusNote: "Awaiting approved client record",
    description:
      "Editorial office directory preserving exact roles and responsibilities without inventing biographies or photographs.",
    fieldsExpected: ["Managing & commissioning editors", "Production editors", "Approved contact routing"],
  },
  {
    id: "subject-editors",
    roleGroup: "Subject Editors",
    statusNote: "Awaiting approved client record",
    description:
      "Subject-specific editorial leads aligned with the eight Research Wings (Engineering, CS, Applied Sciences, Management, Agriculture, Humanities, Healthcare, Interdisciplinary).",
    fieldsExpected: ["Wing assignment", "Exact name & affiliation", "Formal vs. proposed status"],
  },
  {
    id: "advisory-committees",
    roleGroup: "Advisory and Review Committees",
    statusNote: "Awaiting approved client record",
    description:
      "Governance and peer-review committee roster displayed only after formal confirmation and consent records are provided.",
    fieldsExpected: ["Committee name", "Confirmed members", "Approval status label"],
  },
];

/**
 * Manuscript Proposal fields matching ALL 20 required client document items (Zone 07).
 */
export const PROPOSAL_FORM_GROUPS = [
  {
    id: "book-identity",
    title: "1. Proposed Volume Identity",
    fields: [
      "proposedTitle",
      "category",
      "subjectArea",
      "description",
      "targetReadership",
      "distinctiveContribution",
      "comparableBooks",
    ],
  },
  {
    id: "structure-schedule",
    title: "2. Structure & Schedule",
    fields: [
      "tableOfContents",
      "chapterOutline",
      "sampleChapters",
      "estimatedLength",
      "completionSchedule",
    ],
  },
  {
    id: "authorship",
    title: "3. Authors / Editors & Contact",
    fields: [
      "authorNames",
      "affiliations",
      "shortCvs",
      "correspondingContact",
    ],
  },
  {
    id: "disclosures",
    title: "4. Declarations & Permissions",
    fields: [
      "originalityStatement",
      "aiUseDisclosure",
      "competingInterests",
      "permissions",
    ],
  },
] as const;

export const ETHICS_SECTIONS: readonly EthicsSectionSpec[] = [
  {
    id: "publication-ethics",
    code: "E1",
    title: "Publication Ethics",
    summary:
      "Institutional framework governing scholarly integrity, fair editorial decision-making, and transparent conduct across all volumes.",
    statusNote: "Full policy text awaits approved client PDF.",
  },
  {
    id: "originality-citation",
    code: "E2",
    title: "Originality and Citation",
    summary:
      "Expectations regarding original scholarship, proper attribution, plagiarism screening, and accurate bibliographic citation.",
    statusNote: "Full policy text awaits approved client PDF.",
  },
  {
    id: "authorship-disclosure",
    code: "E3",
    title: "Authorship and Disclosure",
    summary:
      "Standards covering authorship criteria, contributor roles, competing interests, funding statements, and responsible AI use disclosure.",
    statusNote: "Full policy text awaits approved client PDF.",
  },
  {
    id: "review-confidentiality",
    code: "E4",
    title: "Review and Confidentiality",
    summary:
      "Confidential handling of manuscripts, proposals, and reviewer reports during editorial screening and expert assessment.",
    statusNote: "Full policy text awaits approved client PDF.",
  },
  {
    id: "copyright",
    code: "E5",
    title: "Copyright",
    summary:
      "Rights, licensing, permissions for third-party figures or excerpts, and author/publisher agreement responsibilities.",
    statusNote: "Full policy text awaits approved client PDF.",
  },
  {
    id: "complaints-appeals",
    code: "E6",
    title: "Complaints and Appeals",
    summary:
      "Documented route for raising editorial appeals, ethical concerns, corrections, or post-publication inquiries.",
    statusNote: "Full policy text awaits approved client PDF.",
  },
  {
    id: "author-guidelines",
    code: "E7",
    title: "Author Guidelines",
    summary:
      "Manuscript formatting expectations, referencing style, artwork resolution, and submission preparation checklist.",
    statusNote: "Full policy text awaits approved client PDF.",
  },
  {
    id: "faqs",
    code: "E8",
    title: "Frequently Asked Questions",
    summary:
      "Concise answers regarding proposals, review timelines, edited-book chapters, production, and post-publication support.",
    statusNote: "Approved FAQ copy awaits client PDF.",
  },
];

export const CONTACT_PLACEHOLDER_CHANNELS = [
  { id: "publishing", label: "Publishing Enquiries", value: "Unpublished — awaiting approved client email" },
  { id: "ethics", label: "Ethics and Complaints", value: "Unpublished — awaiting approved client email" },
  { id: "orders", label: "Orders and Marketing", value: "Unpublished — awaiting approved client email" },
  { id: "phone", label: "Official Telephone", value: "Unpublished — awaiting approved phone number" },
  { id: "address", label: "Office Address", value: "Unpublished — awaiting approved postal address" },
  { id: "website", label: "Official Website", value: "Unpublished — awaiting approved domain URL" },
] as const;

export const AUTHOR_SERVICES_LIST = [
  "Proposal consultation and editorial scope feedback",
  "Structured academic screening and expert peer assessment",
  "Professional copyediting and scholarly typesetting",
  "Hardcover & digital cover design and layout proofing",
  "Bibliographic metadata preparation and distribution coordination",
] as const;
