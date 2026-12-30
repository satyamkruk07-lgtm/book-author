"use client";

import { useState, type FormEvent } from "react";
import { RESEARCH_WINGS } from "@/src/lib/infinite-library/content";
import {
  infiniteLibraryServiceContract,
  type BookProposalPayload,
  type ContactEnquiryPayload,
} from "@/src/lib/infinite-library/services";
import styles from "./InfiniteLibraryWorld.module.css";

const EMPTY_PROPOSAL: BookProposalPayload = {
  proposedTitle: "",
  category: "Monograph",
  subjectArea: RESEARCH_WINGS[0].name,
  description: "",
  targetReadership: "",
  distinctiveContribution: "",
  comparableBooks: "",
  tableOfContents: "",
  chapterOutline: "",
  sampleChapters: "",
  estimatedLength: "",
  completionSchedule: "",
  authorNames: "",
  affiliations: "",
  shortCvs: "",
  correspondingContact: "",
  originalityStatement: "",
  aiUseDisclosure: "",
  competingInterests: "",
  permissions: "",
  attachmentFileNames: [],
};

export function BookProposalForm({ onClose }: { onClose?: () => void }) {
  const [form, setForm] = useState<BookProposalPayload>(EMPTY_PROPOSAL);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const update = (key: keyof BookProposalPayload, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    setForm((prev) => ({
      ...prev,
      attachmentFileNames: Array.from(files).map((f) => f.name),
    }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await infiniteLibraryServiceContract.submitBookProposal(form);
      setStatusMessage(res.ok ? `Saved reference: ${res.referenceId}` : res.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.formGrid} onSubmit={handleSubmit} data-lenis-prevent="true">
      <p className={styles.formNotice}>
        All 20 client proposal fields are active and validated locally. Supabase persistence
        will be enabled once the backend submission milestone is approved — submissions are
        <strong> not yet saved</strong>.
      </p>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>1. Proposed Volume Identity</legend>
        <div className={styles.twoCol}>
          <label className={styles.field}>
            <span>Proposed Book Title *</span>
            <input id="ba-field-1" name="ba_field_1"
              required
              type="text"
              value={form.proposedTitle}
              onChange={(e) => update("proposedTitle", e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>Category *</span>
            <select id="ba-field-2" name="ba_field_2"
              value={form.category}
              onChange={(e) => update("category", e.target.value)}
            >
              <option>Monograph</option>
              <option>Edited Volume</option>
              <option>Textbook</option>
              <option>Reference Handbook</option>
              <option>Conference / Symposium Volume</option>
            </select>
          </label>
        </div>

        <label className={styles.field}>
          <span>Subject Area *</span>
          <select id="ba-field-3" name="ba_field_3"
            value={form.subjectArea}
            onChange={(e) => update("subjectArea", e.target.value)}
          >
            {RESEARCH_WINGS.map((w) => (
              <option key={w.id} value={w.name}>
                {w.name}
              </option>
            ))}
          </select>
        </label>

        <label className={styles.field}>
          <span>Description / Synopsis *</span>
          <textarea id="ba-field-4" name="ba_field_4"
            required
            rows={3}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
          />
        </label>

        <div className={styles.twoCol}>
          <label className={styles.field}>
            <span>Target Readership *</span>
            <input id="ba-field-5" name="ba_field_5"
              required
              type="text"
              value={form.targetReadership}
              onChange={(e) => update("targetReadership", e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>Comparable Books</span>
            <input id="ba-field-6" name="ba_field_6"
              type="text"
              value={form.comparableBooks}
              onChange={(e) => update("comparableBooks", e.target.value)}
            />
          </label>
        </div>

        <label className={styles.field}>
          <span>Distinctive Contribution *</span>
          <textarea id="ba-field-7" name="ba_field_7"
            required
            rows={2}
            value={form.distinctiveContribution}
            onChange={(e) => update("distinctiveContribution", e.target.value)}
          />
        </label>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>2. Structure, Sample & Schedule</legend>
        <label className={styles.field}>
          <span>Table of Contents *</span>
          <textarea id="ba-field-8" name="ba_field_8"
            required
            rows={3}
            value={form.tableOfContents}
            onChange={(e) => update("tableOfContents", e.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span>Chapter Outline *</span>
          <textarea id="ba-field-9" name="ba_field_9"
            required
            rows={3}
            value={form.chapterOutline}
            onChange={(e) => update("chapterOutline", e.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span>Sample Chapters (Summary or Notes)</span>
          <textarea id="ba-field-10" name="ba_field_10"
            rows={2}
            value={form.sampleChapters}
            onChange={(e) => update("sampleChapters", e.target.value)}
          />
        </label>
        <div className={styles.twoCol}>
          <label className={styles.field}>
            <span>Estimated Length (Words / Pages) *</span>
            <input id="ba-field-11" name="ba_field_11"
              required
              type="text"
              value={form.estimatedLength}
              onChange={(e) => update("estimatedLength", e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>Completion Schedule *</span>
            <input id="ba-field-12" name="ba_field_12"
              required
              type="text"
              value={form.completionSchedule}
              onChange={(e) => update("completionSchedule", e.target.value)}
            />
          </label>
        </div>
        <label className={styles.field}>
          <span>Document Upload (enabled when backend storage is active)</span>
          <input id="ba-field-13" name="ba_field_13"
            type="file"
            multiple
            accept=".pdf,.doc,.docx"
            onChange={(e) => handleFiles(e.target.files)}
          />
          {form.attachmentFileNames && form.attachmentFileNames.length > 0 ? (
            <small className={styles.fileList}>
              Selected locally: {form.attachmentFileNames.join(", ")}
            </small>
          ) : null}
        </label>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>3. Authors / Editors & Contact</legend>
        <div className={styles.twoCol}>
          <label className={styles.field}>
            <span>Author / Editor Names *</span>
            <input id="ba-field-14" name="ba_field_14"
              required
              type="text"
              value={form.authorNames}
              onChange={(e) => update("authorNames", e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>Affiliations *</span>
            <input id="ba-field-15" name="ba_field_15"
              required
              type="text"
              value={form.affiliations}
              onChange={(e) => update("affiliations", e.target.value)}
            />
          </label>
        </div>
        <label className={styles.field}>
          <span>Short CVs / Academic Biographies *</span>
          <textarea id="ba-field-16" name="ba_field_16"
            required
            rows={2}
            value={form.shortCvs}
            onChange={(e) => update("shortCvs", e.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span>Corresponding Author Contact (Email / Phone) *</span>
          <input id="ba-field-17" name="ba_field_17"
            required
            type="text"
            value={form.correspondingContact}
            onChange={(e) => update("correspondingContact", e.target.value)}
          />
        </label>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>4. Ethics, Disclosures & Permissions</legend>
        <label className={styles.field}>
          <span>Originality Statement *</span>
          <textarea id="ba-field-18" name="ba_field_18"
            required
            rows={2}
            value={form.originalityStatement}
            onChange={(e) => update("originalityStatement", e.target.value)}
          />
        </label>
        <label className={styles.field}>
          <span>AI Use Disclosure *</span>
          <textarea id="ba-field-19" name="ba_field_19"
            required
            rows={2}
            value={form.aiUseDisclosure}
            onChange={(e) => update("aiUseDisclosure", e.target.value)}
          />
        </label>
        <div className={styles.twoCol}>
          <label className={styles.field}>
            <span>Competing Interests *</span>
            <input id="ba-field-20" name="ba_field_20"
              required
              type="text"
              value={form.competingInterests}
              onChange={(e) => update("competingInterests", e.target.value)}
            />
          </label>
          <label className={styles.field}>
            <span>Third-Party Permissions *</span>
            <input id="ba-field-21" name="ba_field_21"
              required
              type="text"
              value={form.permissions}
              onChange={(e) => update("permissions", e.target.value)}
            />
          </label>
        </div>
      </fieldset>

      {statusMessage ? (
        <div className={styles.statusBanner} role="status">
          {statusMessage}
        </div>
      ) : null}

      <div className={styles.formActions}>
        <button type="submit" className={styles.btnPrimary} disabled={submitting}>
          {submitting ? "Validating…" : "Validate Proposal"}
        </button>
        {onClose ? (
          <button type="button" className={styles.btnGhost} onClick={onClose}>
            Close
          </button>
        ) : null}
      </div>
    </form>
  );
}

export function ContactEnquiryForm({ onClose }: { onClose?: () => void }) {
  const [form, setForm] = useState<ContactEnquiryPayload>({
    channel: "publishing",
    fullName: "",
    email: "",
    affiliation: "",
    subject: "",
    message: "",
  });
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await infiniteLibraryServiceContract.submitContactEnquiry(form);
      setStatusMessage(res.ok ? `Saved reference: ${res.referenceId}` : res.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className={styles.formGrid} onSubmit={handleSubmit} data-lenis-prevent="true">
      <p className={styles.formNotice}>
        Local validation active. Email / database delivery is not yet connected —
        messages are <strong>not transmitted</strong> in this milestone.
      </p>
      <div className={styles.twoCol}>
        <label className={styles.field}>
          <span>Enquiry Desk *</span>
          <select id="ba-field-22" name="ba_field_22"
            value={form.channel}
            onChange={(e) =>
              setForm((p) => ({ ...p, channel: e.target.value as ContactEnquiryPayload["channel"] }))
            }
          >
            <option value="publishing">Publishing Enquiries</option>
            <option value="ethics">Ethics and Complaints</option>
            <option value="orders">Orders and Marketing</option>
            <option value="general">General Correspondence</option>
          </select>
        </label>
        <label className={styles.field}>
          <span>Full Name *</span>
          <input id="ba-field-23" name="ba_field_23"
            required
            type="text"
            value={form.fullName}
            onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
          />
        </label>
      </div>
      <div className={styles.twoCol}>
        <label className={styles.field}>
          <span>Email Address *</span>
          <input id="ba-field-24" name="ba_field_24"
            required
            type="email"
            value={form.email}
            onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          />
        </label>
        <label className={styles.field}>
          <span>Institution / Affiliation</span>
          <input id="ba-field-25" name="ba_field_25"
            type="text"
            value={form.affiliation ?? ""}
            onChange={(e) => setForm((p) => ({ ...p, affiliation: e.target.value }))}
          />
        </label>
      </div>
      <label className={styles.field}>
        <span>Subject *</span>
        <input id="ba-field-26" name="ba_field_26"
          required
          type="text"
          value={form.subject}
          onChange={(e) => setForm((p) => ({ ...p, subject: e.target.value }))}
        />
      </label>
      <label className={styles.field}>
        <span>Message *</span>
        <textarea id="ba-field-27" name="ba_field_27"
          required
          rows={4}
          value={form.message}
          onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
        />
      </label>

      {statusMessage ? (
        <div className={styles.statusBanner} role="status">
          {statusMessage}
        </div>
      ) : null}

      <div className={styles.formActions}>
        <button type="submit" className={styles.btnPrimary} disabled={submitting}>
          {submitting ? "Validating…" : "Validate Enquiry"}
        </button>
        {onClose ? (
          <button type="button" className={styles.btnGhost} onClick={onClose}>
            Close
          </button>
        ) : null}
      </div>
    </form>
  );
}
