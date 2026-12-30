import type { BookCoverTextureSpec } from "@/src/components/library/library-textures";

export type DesignationStatus = "approved" | "proposed";

export interface BookCatalogueEntry {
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
  /** True for illustrative specimens until approved ISBN/pricing/purchase records are supplied. */
  isPreviewPlaceholder: boolean;
}

export interface AuthorProfile {
  id: string;
  fullName: string;
  affiliation: string;
  shortBio?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  affiliation: string;
  status: DesignationStatus;
  tier: "founder" | "management" | "editorial";
  bio?: string;
}

export interface SubjectArea {
  id: string;
  code: string;
  name: string;
  shortLabel: string;
  topics: string;
  summary: string;
  side: "left" | "right";
  z: number;
  cloth: string;
  foil: string;
  accentLight: string;
  motif: BookCoverTextureSpec["motif"];
}

export interface PublishingStage {
  id: string;
  number: string;
  title: string;
  shortLabel: string;
  z: number;
  side: "left" | "right";
  lightColor: string;
  expectation: string;
  deliverables: readonly string[];
}

export interface ChapterCall {
  id: string;
  bookTitle: string;
  themes: string;
  editors: readonly string[];
  eligibility: string;
  chapterLength: string;
  importantDates: string;
  submissionInstructions: string;
  publicationCharges: string;
  approved: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface PolicyItem {
  id: string;
  code: string;
  title: string;
  body: string;
}

export interface ContactChannel {
  id: string;
  label: string;
  placeholder: string;
  isPublished: boolean;
}
