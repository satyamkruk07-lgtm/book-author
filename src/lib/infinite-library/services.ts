/**
 * Typed service interfaces for future Supabase backend integration.
 * NOTE: Database schema is NOT modified in this milestone, and no live
 * persistence calls are fabricated.
 */

export type PublicationRecord = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  wingId: string;
  authors: string[];
  isbn?: string;
  publicationYear?: number;
  binding?: string;
  coverUrl?: string;
  synopsis: string;
  approved: boolean;
  publishedAt?: string;
};

export type AuthorProfileRecord = {
  id: string;
  fullName: string;
  affiliation: string;
  shortBio?: string;
  orcid?: string;
  approved: boolean;
};

export type EditorialMemberRecord = {
  id: string;
  fullName: string;
  group: "founder" | "management" | "editorial" | "subject" | "advisory";
  designation: string;
  designationStatus: "approved" | "proposed";
  affiliation: string;
  wingId?: string;
  sortOrder: number;
};

export type OpenChapterCallRecord = {
  id: string;
  title: string;
  bookTheme: string;
  editors: string[];
  eligibility: string;
  chapterRequirements: string;
  importantDates: Record<string, string>;
  submissionInstructions: string;
  publicationCharges?: string;
  isActive: boolean;
  approved: boolean;
};

export type BookProposalPayload = {
  proposedTitle: string;
  category: string;
  subjectArea: string;
  description: string;
  targetReadership: string;
  distinctiveContribution: string;
  comparableBooks: string;
  tableOfContents: string;
  chapterOutline: string;
  sampleChapters: string;
  estimatedLength: string;
  completionSchedule: string;
  authorNames: string;
  affiliations: string;
  shortCvs: string;
  correspondingContact: string;
  originalityStatement: string;
  aiUseDisclosure: string;
  competingInterests: string;
  permissions: string;
  /** File upload keys populated once Supabase Storage bucket is enabled. */
  attachmentFileNames?: string[];
};

export type ChapterSubmissionPayload = {
  callId: string;
  chapterTitle: string;
  authorNames: string;
  affiliation: string;
  correspondingEmail: string;
  abstractText: string;
  originalityConfirmed: boolean;
};

export type ContactEnquiryPayload = {
  channel: "publishing" | "ethics" | "orders" | "general";
  fullName: string;
  email: string;
  affiliation?: string;
  subject: string;
  message: string;
};

export type SubmissionResult =
  | { ok: true; persisted: true; referenceId: string }
  | { ok: false; persisted: false; reason: "backend-not-connected"; message: string };

/**
 * Placeholder client interface showing the exact contract awaiting backend wiring.
 * Explicitly returns `persisted: false` so UI never falsely claims data was saved.
 */
export const infiniteLibraryServiceContract = {
  async submitBookProposal(payload: BookProposalPayload): Promise<SubmissionResult> {
    void payload;
    return {
      ok: false,
      persisted: false,
      reason: "backend-not-connected",
      message:
        "Validation passed locally. Proposal backend persistence is not connected yet — no record was saved to Supabase.",
    };
  },
  async submitContactEnquiry(payload: ContactEnquiryPayload): Promise<SubmissionResult> {
    void payload;
    return {
      ok: false,
      persisted: false,
      reason: "backend-not-connected",
      message:
        "Validation passed locally. Enquiry backend persistence is not connected yet — no message was sent.",
    };
  },
};
