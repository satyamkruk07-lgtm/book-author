import type {
  BookCatalogueEntry,
  ChapterCall,
  ContactChannel,
  FAQItem,
  PolicyItem,
  PublishingStage,
  SubjectArea,
  TeamMember,
} from "./types";

export type ResearchWingSpec = SubjectArea;
export type GalleryPreviewVolume = BookCatalogueEntry;

export const PUBLISHING_HOUSE_META = {
  workingLabel: "[Approved Publishing House Name]",
  brandDisplay: "Book Author",
  tagline: "Empowering Knowledge, Inspiring Innovation",
  heroHeading: "Publish Knowledge.",
  heroAccent: "Inspire Innovation.",
  homeIntro:
    "[Approved Publishing House Name] is a proposed independent academic publishing platform dedicated to sharing original research, educational resources and professional knowledge. We aim to help authors transform ideas into high-quality books through professional editorial support, independent review and responsible publishing.",
  whatWePublish:
    "Academic textbooks, edited volumes, reference books, research monographs, conference proceedings, technical books, laboratory manuals, competitive examination resources, e-books and general educational titles.",
  whyPublishWithUs: [
    "A multidisciplinary approach to academic and professional publishing.",
    "Transparent editorial assessment and independent expert review.",
    "Support with manuscript preparation, production and digital publication.",
    "Clear written agreements and responsible author communication.",
  ],
  featuredPublicationsNote:
    "Explore our catalogue as approved titles become available. Book listings will include title, authors/editors, abstract or description, format, edition, ISBN where assigned, price and verified purchase link.",
} as const;

export const ABOUT_CONTENT = {
  intro:
    "[Approved Publishing House Name] has been proposed to create an accessible and professional publishing platform for academicians, researchers, scholars, students and industry professionals. The house aims to support academic excellence, original scholarship and interdisciplinary work through print and digital publication.",
  vision:
    "To develop a respected academic publishing house that promotes innovation and makes quality knowledge available to diverse readers.",
  mission:
    "To support authors through ethical review, professional editing and transparent publishing services; encourage original research; and expand access to educational and scholarly publications.",
  foundersMessageQuote:
    "“Knowledge becomes more valuable when it reaches the people who can learn from it and apply it. Through this publishing initiative, my aim is to create a professional and ethical platform where academicians, researchers and young scholars can share original work across disciplines. We seek to build trust through academic quality, transparent communication and responsible publishing practices.”",
  founderSignoff: "Mr. Riyasat Ali — Advocate and Founder",
} as const;

/**
 * Exact client PDF records for Management Leadership & Complete Editorial Team.
 * Proposed designations are explicitly flagged `status: "proposed"`.
 */
export const MANAGEMENT_LEADERSHIP: readonly TeamMember[] = [
  {
    id: "riyasat-ali",
    name: "Mr. Riyasat Ali",
    role: "Founder · Advocate",
    affiliation: "Advocate",
    status: "approved",
    tier: "founder",
    bio: "Mr. Riyasat Ali is a legal professional and the founder of the publishing house. His vision is to establish a trusted platform that promotes academic excellence, research innovation and ethical publishing. With his legal background, he aims to ensure transparency, protect intellectual property rights and maintain professional standards in publication. He is committed to creating meaningful opportunities for academicians, researchers and young scholars to share their knowledge through quality publications.",
  },
  {
    id: "mohammad-sayeed",
    name: "Mr. Mohammad Sayeed",
    role: "Managing Editor, Legal & Publication Ethics Advisor (proposed)",
    affiliation: "Assistant Professor, Civil Engineering, Shivalik University, Dehradun",
    status: "proposed",
    tier: "management",
    bio: "Mr. Mohammad Sayeed is an academician in the Department of Civil Engineering, Shivalik University, Dehradun, with a background in Water Resources and Environmental Engineering. His academic interests include hydrological modelling, flood and dam breach analysis, and applied computational tools. His publishing initiative seeks to encourage research, teaching resources and knowledge sharing across disciplines.",
  },
  {
    id: "abhishek-sharma",
    name: "Dr. Abhishek Sharma",
    role: "Chairperson, Management Advisory Body (proposed)",
    affiliation: "Professor, EC, Nagarjuna College, Bangalore",
    status: "proposed",
    tier: "management",
  },
  {
    id: "uc-gupta",
    name: "Dr. U. C. Gupta",
    role: "Director, Academic management (proposed)",
    affiliation: "Professor, Applied Sciences, Shivalik University, Dehradun",
    status: "proposed",
    tier: "management",
  },
];

export const EDITORIAL_TEAM: readonly TeamMember[] = [
  {
    id: "kumar-gaurav",
    name: "Dr. Kumar Gaurav",
    role: "Executive Editor (proposed)",
    affiliation: "Assistant Professor, School of Agricultural Sciences, Shivalik University, Dehradun",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "sahedev",
    name: "Dr. Sahedev",
    role: "Associate Editor (proposed)",
    affiliation: "Assistant Professor, Applied Sciences, Shivalik University, Dehradun",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "suchita-joshi",
    name: "Dr. Suchita Joshi",
    role: "Subject Editor – Applied Sciences (proposed)",
    affiliation: "Assistant Professor, Applied Sciences, Shivalik University, Dehradun",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "deepak-kumar",
    name: "Dr. Deepak Kumar",
    role: "Subject Editor – Soil and Water Conservation (proposed)",
    affiliation:
      "Associate Professor, Soil and Water Conservation, G. B. Pant University of Agriculture and Technology, Pantnagar",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "saurabh-gangola",
    name: "Dr. Saurabh Gangola",
    role: "Subject Editor – Microbiology (proposed)",
    affiliation: "Associate Professor, Department of Microbiology, GEU, Dehradun",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "vipul-negi",
    name: "Mr. Vipul Negi",
    role: "Subject Editor – Pharmacy (proposed)",
    affiliation: "Assistant Professor, Pharmacy (institution not specified)",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "navneet-joshi",
    name: "Dr. Navneet Joshi",
    role: "Subject Editor – Allied Sciences (proposed)",
    affiliation: "Professor, Department of Allied Sciences, GEHU",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "azaz-pathan-khan",
    name: "Dr. Azaz Pathan Khan",
    role: "Subject Editor – Hydrology (proposed)",
    affiliation: "Expert Hydrologist, Agrocast Private Limited, IIT Gandhinagar (as provided)",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "jyothi-prasad",
    name: "Dr. Jyothi Prasad",
    role: "Subject Editor – Civil and Water Resources Engineering (proposed)",
    affiliation: "Professor, Civil Engineering, G. B. Pant University",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "bhuvan-chandra-bhatt",
    name: "Mr. Bhuvan Chandra Bhatt",
    role: "Subject Editor – Civil Engineering (proposed)",
    affiliation: "Assistant Professor, Civil Engineering, Shivalik University, Dehradun",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "rajat-mishra",
    name: "Dr. Rajat Mishra",
    role: "Subject Editor – Soil and Water Conservation (proposed)",
    affiliation: "Assistant Professor, Soil and Water Conservation, CSA University, Kanpur",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "divya",
    name: "Dr. Divya",
    role: "Subject Editor – Science (proposed)",
    affiliation: "Assistant Professor, School of Science, Vivek University, Bijnor",
    status: "proposed",
    tier: "editorial",
  },
  {
    id: "ritambhara-thakur",
    name: "Er. Ritambhara Thakur",
    role: "Industry Editorial Advisor – Construction and Practice (proposed)",
    affiliation: "Director and Founder, Urbanbuild Company",
    status: "proposed",
    tier: "editorial",
  },
];

export const ADVISORY_COMMITTEES_INFO = {
  summary:
    "The proposed publishing structure includes an Editorial Board, National and International Advisory Board, Scientific and Academic Advisory Committee, Peer Review Committee, Publication Ethics Committee, and ISBN and Copyright Committee. Designations and membership will be displayed after formal approval.",
  committees: [
    "Editorial Board",
    "National and International Advisory Board",
    "Scientific and Academic Advisory Committee",
    "Peer Review Committee",
    "Publication Ethics Committee",
    "ISBN and Copyright Committee",
  ],
} as const;

export const RESEARCH_WINGS: readonly SubjectArea[] = [
  {
    id: "engineering",
    code: "W1",
    name: "Engineering and Technology",
    shortLabel: "Engineering",
    topics: "Civil, mechanical, electrical, electronics and emerging technologies",
    summary: "Civil, mechanical, electrical, electronics and emerging technologies.",
    side: "left",
    z: -38.5,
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
    topics: "AI, machine learning, data science and cybersecurity",
    summary: "AI, machine learning, data science and cybersecurity.",
    side: "right",
    z: -42.5,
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
    topics: "Mathematics, physics, chemistry and environmental science",
    summary: "Mathematics, physics, chemistry and environmental science.",
    side: "left",
    z: -46.5,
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
    topics: "Finance, marketing, economics, entrepreneurship and HR",
    summary: "Finance, marketing, economics, entrepreneurship and HR.",
    side: "right",
    z: -50.5,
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
    topics: "Agriculture, water resources, climate change and sustainability",
    summary: "Agriculture, water resources, climate change and sustainability.",
    side: "left",
    z: -54.5,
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
    topics: "Education, psychology, sociology and languages",
    summary: "Education, psychology, sociology and languages.",
    side: "right",
    z: -58.5,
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
    topics: "Healthcare technology, pharmacy and public health",
    summary: "Healthcare technology, pharmacy and public health.",
    side: "left",
    z: -62.5,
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
    topics: "Innovation, sustainable development and advanced research",
    summary: "Innovation, sustainable development and advanced research.",
    side: "right",
    z: -66.0,
    cloth: "#3b2f3d",
    foil: "#e8d8bc",
    accentLight: "#dec094",
    motif: "compass",
  },
];

/**
 * Five clearly labeled illustrative preview specimens inside Zone 04.
 * No fabricated published titles, ISBNs, pricing, or purchase links.
 */
export const GALLERY_PREVIEW_VOLUMES: readonly BookCatalogueEntry[] = [
  {
    id: "gallery-preview-01",
    volumeLabel: "Preview · I",
    title: "Technical Monographs",
    subtitle: "Illustrative Preview Only",
    discipline: "Engineering & Technology",
    binding: "Slate buckram · antique gold foil",
    summary:
      "Illustrative display volume representing future approved textbooks, monographs, and technical books. Approved titles, authors/editors, ISBN where assigned, price, and verified purchase links will replace this placeholder.",
    scopeNotes: [
      "No fabricated ISBN, price, or purchase link",
      "Prepared for approved 2:3 cover artwork",
      "Ready for future Supabase catalogue integration",
    ],
    shelfPos: [-7.2, 2.5, -81.0],
    floatPos: [-3.15, 2.88, -80.2],
    rotY: 0.45,
    cover: {
      volumeLabel: "Preview · I",
      title: "Technical Monographs",
      subtitle: "Illustrative Preview",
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
      "Illustrative specimen representing peer-reviewed reference books, laboratory manuals, and scientific monographs once formally approved.",
    scopeNotes: [
      "No fabricated authorship or publication dates",
      "Supports mathematical notation & figure plates",
      "Illustrative development specimen only",
    ],
    shelfPos: [-4.1, 2.7, -84.2],
    floatPos: [-1.58, 3.05, -81.5],
    rotY: 0.22,
    cover: {
      volumeLabel: "Preview · II",
      title: "Empirical Inquiry",
      subtitle: "Illustrative Preview",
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
      "Centerpiece exhibition specimen demonstrating clothbound hardcover geometry, gilt stamping, striated page edges, and interactive 3D inspection.",
    scopeNotes: [
      "Reserved for approved institutional edition details",
      "Zero external URLs or third-party artwork",
      "Interactive 3D rotation showcase",
    ],
    shelfPos: [0.0, 2.95, -86.2],
    floatPos: [0.0, 3.18, -82.0],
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
    discipline: "Agriculture & Environmental Studies",
    binding: "Olive linen · brushed gold foil",
    summary:
      "Illustrative specimen representing edited volumes and sustainability research pending official publication records.",
    scopeNotes: [
      "Awaiting approved catalogue entry",
      "Chamfered clothboard & gilded top page edge",
      "Not a published or contracted title",
    ],
    shelfPos: [4.1, 2.7, -84.2],
    floatPos: [1.58, 3.05, -81.5],
    rotY: -0.22,
    cover: {
      volumeLabel: "Preview · IV",
      title: "Sustainable Systems",
      subtitle: "Illustrative Preview",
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
    discipline: "Medical, Healthcare & Management",
    binding: "Walnut cloth · champagne foil",
    summary:
      "Illustrative specimen representing interdisciplinary monographs in healthcare technology, pharmacy, public health, and commerce.",
    scopeNotes: [
      "No unverified ISBN, price, or commercial claim",
      "Prepared for print and e-book edition metadata",
      "Placeholder specimen only",
    ],
    shelfPos: [7.2, 2.5, -81.0],
    floatPos: [3.15, 2.88, -80.2],
    rotY: -0.45,
    cover: {
      volumeLabel: "Preview · V",
      title: "Health & Governance",
      subtitle: "Illustrative Preview",
      discipline: "Healthcare & Management",
      cloth: "#443124",
      clothDeep: "#281c14",
      foil: "#e7d5b2",
      muted: "#c2b098",
      motif: "meridian",
    },
    isPreviewPlaceholder: true,
  },
];

export const PUBLISHING_CHAMBERS: readonly PublishingStage[] = [
  {
    id: "chamber-01",
    number: "01",
    title: "Proposal Submission",
    shortLabel: "Proposal",
    z: -115.0,
    side: "left",
    lightColor: "#ffdca0",
    expectation: "Submit a proposal and author details through the designated form.",
    deliverables: [
      "Proposed title, category, subject area & purpose",
      "Table of contents, outline, sample chapter(s) & schedule",
      "Originality, AI use, competing interests & permissions",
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
    expectation: "The editorial team checks scope, completeness and originality.",
    deliverables: [
      "Subject area & academic scope alignment",
      "Submission completeness verification",
      "Similarity & originality pre-check",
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
    expectation:
      "Independent specialists evaluate the work, where appropriate, and recommend revisions.",
    deliverables: [
      "Independent specialist evaluation",
      "Structured revision recommendations",
      "Confidential reviewer assessment",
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
    expectation:
      "An independent editorial decision is communicated; accepted projects receive written terms before publication.",
    deliverables: [
      "Independent editorial decision notice",
      "Written terms, rights, royalties & charges prior to commitment",
      "Confirmed delivery & production timeline",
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
    expectation:
      "Copyediting, typesetting, cover design, proofreading and author proof approval.",
    deliverables: [
      "Language editing & proofreading",
      "Interior formatting, typesetting & cover design",
      "Author proof review & final approval",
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
    expectation:
      "Approved print/digital publication with accurate metadata and ISBN if assigned; distribution through available channels.",
    deliverables: [
      "Print, print-on-demand & e-book production",
      "Accurate bibliographic metadata & ISBN where assigned",
      "Distribution across available channels",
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
    expectation: "Corrections, enquiries and royalty records handled under the relevant agreement.",
    deliverables: [
      "Corrections, updates & reader enquiries",
      "Royalty records & author reporting",
      "Ongoing catalogue stewardship",
    ],
  },
];

export const PUBLISH_WITH_US_CONTENT = {
  intro:
    "We welcome original proposals for textbooks, scholarly monographs, edited volumes, reference works, laboratory manuals and professional books. We invite researchers, educators and practitioners to submit work relevant to our subject areas.",
  whatToSubmit: [
    "Proposed book title, category, subject area and a concise description of its purpose.",
    "Target readership, distinctive contribution and competing or comparable books.",
    "Proposed table of contents and chapter outline, sample chapter(s), estimated length and completion schedule.",
    "Author/editor names, affiliations, short CVs and corresponding author contact.",
    "Statement of originality, relevant AI use, competing interests and permissions for third-party content.",
  ],
  authorServices: [
    "Manuscript evaluation and editorial screening",
    "Independent expert review and similarity screening",
    "Language editing, proofreading and author proof approval",
    "Book formatting, typesetting and professional cover design",
    "ISBN application support and copyright documentation/registration assistance",
    "Print-on-demand, print and e-book production",
    "Book marketing, distribution and author royalty administration",
  ],
  authorGuidelines:
    "Authors must submit original, properly referenced work and identify all contributors accurately. Before submission, check permissions for images, tables, datasets and other protected material. Manuscripts should be clear, technically accurate and suitable for the intended audience. We may request revisions and further documentation. Publication charges, optional services, royalties, copyright/licensing terms, print formats, anticipated timelines and applicable refund/withdrawal conditions will be communicated in writing before an author makes a commitment. The editorial decision will not depend on payment. ISBN assignment is subject to agency requirements and is not a promise of indexing or academic recognition.",
} as const;

export const CHAPTER_CALLS_CONTENT = {
  intro:
    "We invite original chapters for announced edited books. Each call will specify the book title, themes, editor names, eligibility, chapter length, submission instructions, important dates and any applicable publication charges. Proposals and chapters will be considered on academic merit; submission does not guarantee acceptance.",
  emptyState: "No open calls at present.",
  activeCalls: [] as readonly ChapterCall[],
} as const;

export const ETHICS_ARCHIVE_CONTENT = {
  policyLead:
    "Our proposed policy is to protect the reliability of published knowledge through independent editorial decisions and fair treatment of all authors.",
  policies: [
    {
      id: "originality-citation",
      code: "E1",
      title: "Originality and Citation",
      body: "Plagiarism, fabricated data, falsification and unauthorised reuse are not accepted. Similarity findings are assessed in context.",
    },
    {
      id: "authorship-disclosure",
      code: "E2",
      title: "Authorship and Disclosure",
      body: "All contributors must be accurately identified; competing interests and relevant AI assistance must be disclosed.",
    },
    {
      id: "review-confidentiality",
      code: "E3",
      title: "Review and Confidentiality",
      body: "Reviewers and editors must maintain confidentiality and disclose conflicts. Submissions by the founder or editorial team will be evaluated independently.",
    },
    {
      id: "copyright",
      code: "E4",
      title: "Copyright",
      body: "Authors must secure relevant permissions; rights and licences are set out in written agreements.",
    },
    {
      id: "complaints-appeals",
      code: "E5",
      title: "Complaints and Appeals",
      body: "Authors or readers may contact the designated ethics channel; concerns should be reviewed independently and may lead to correction, withdrawal or retraction.",
    },
  ] satisfies readonly PolicyItem[],
  faqs: [
    {
      id: "faq-1",
      question: "Can I propose a book before completing the manuscript?",
      answer: "Yes. Submit an outline, intended readership and samples. The editorial team may ask for more material.",
    },
    {
      id: "faq-2",
      question: "Does payment guarantee publication?",
      answer: "No. Publication depends on editorial assessment and compliance with publishing requirements.",
    },
    {
      id: "faq-3",
      question: "Will my book receive an ISBN?",
      answer: "Eligible formats may receive an ISBN through the national agency, subject to its requirements and approval.",
    },
    {
      id: "faq-4",
      question: "Are all books internationally indexed?",
      answer: "No indexing, accreditation or distribution status is guaranteed. Any confirmed listing will be stated accurately on the relevant title page.",
    },
    {
      id: "faq-5",
      question: "How are royalties and charges managed?",
      answer: "The applicable written author agreement will specify payment, royalty, rights and reporting terms.",
    },
  ] satisfies readonly FAQItem[],
} as const;

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  { id: "publishing", label: "Publishing enquiries", placeholder: "[official editorial email]", isPublished: false },
  { id: "ethics", label: "Ethics and complaints", placeholder: "[official ethics email]", isPublished: false },
  { id: "orders", label: "Orders and marketing", placeholder: "[official support email]", isPublished: false },
  { id: "address", label: "Office address", placeholder: "[approved full business address and PIN]", isPublished: false },
  { id: "phone", label: "Telephone", placeholder: "[official business contact]", isPublished: false },
  { id: "website", label: "Website", placeholder: "[approved domain]", isPublished: false },
];

export const FOOTER_META = {
  copyright: "© [Year] [Approved Publishing House Name]. All rights reserved as applicable.",
  links: ["About Us", "Author Guidelines", "Publication Ethics", "Privacy Policy", "Terms", "Contact"],
} as const;
