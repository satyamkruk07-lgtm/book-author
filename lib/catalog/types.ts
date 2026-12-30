export type CoverMotif =
  | "arch"
  | "grid"
  | "compass"
  | "column"
  | "meridian"
  | "folios";

export type BookPalette = {
  /** Cloth / board base hex color. */
  cloth: string;
  /** Secondary depth / shadow tone hex color. */
  clothDeep: string;
  /** Foil stamping / title ink hex color. */
  foil: string;
  /** Muted secondary ink hex color on cover. */
  inkMuted: string;
  /** Paper block edge tint. */
  pageEdge: string;
};

export type CatalogTopic = {
  title: string;
  body: string;
};

export type CatalogVolume = {
  id: string;
  slug: string;
  /** Display title (placeholder until approved titles are supplied). */
  title: string;
  subtitle: string;
  seriesLabel: string;
  volumeNumber: string;
  /** Attribution label (never fabricate real-world author names). */
  authorLabel: string;
  /** Display year or placeholder label. */
  editionYear: string;
  discipline: string;
  bindingLabel: string;
  formatLabel: string;
  synopsis: string;
  topics: readonly CatalogTopic[];
  editorialNote: string;
  coverMotif: CoverMotif;
  palette: BookPalette;
  /** Optional approved local or Supabase Storage cover image URL (no hotlinks). */
  coverImageUrl?: string;
  /** Optional approved cover motion loop URL (muted MP4). */
  motionVideoUrl?: string;
  /** Explicit flag ensuring sample records are never mistaken for real editions. */
  isSamplePlaceholder: boolean;
};

export type BookshelfPreviewNotice = {
  label: string;
  summary: string;
  sourcePackage: string;
  volumeCount: number;
  isDevelopmentPreview: true;
};
