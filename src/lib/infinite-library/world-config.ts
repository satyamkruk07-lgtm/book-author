export type InfiniteZoneId =
  | "entrance"
  | "atrium"
  | "research"
  | "gallery"
  | "editorial"
  | "chambers"
  | "manuscript"
  | "chapters"
  | "ethics"
  | "lounge";

export type InfiniteZone = {
  id: InfiniteZoneId;
  index: number;
  code: string;
  title: string;
  shortLabel: string;
  eyebrow: string;
  /** Scroll range [start, end] across the 2800vh continuous journey. */
  range: readonly [number, number];
  /** Target scroll progress when jumping directly via nav/rail. */
  anchorProgress: number;
  /** Physical Z span of the architectural hall (meters). */
  zSpan: readonly [number, number];
  /** Ambient warmth color tint interpolated in lighting rig. */
  accentHex: string;
};

export type WorldNavItem = {
  label: string;
  zoneId: InfiniteZoneId;
  targetProgress: number;
};

/**
 * Single authoritative mutable scroll & pointer state read inside R3F useFrame.
 * Updating properties here NEVER triggers React re-renders.
 */
export const worldScrollState = {
  targetProgress: 0,
  currentProgress: 0,
  pointerX: 0,
  pointerY: 0,
  activeZoneIndex: 0,
  reducedMotion: false,
  selectedVolumeId: null as string | null,
  selectedWingId: null as string | null,
};

/** Total desktop scroll length for the continuous 10-zone architectural journey. */
export const WORLD_SCROLL_VH = 2800;

export const INFINITE_ZONES: readonly InfiniteZone[] = [
  {
    id: "entrance",
    index: 0,
    code: "01",
    title: "The Mysterious Entrance",
    shortLabel: "Entrance",
    eyebrow: "Exterior Portico · Ceremonial Doors",
    range: [0.0, 0.08],
    anchorProgress: 0.0,
    zSpan: [13.6, -11.5],
    accentHex: "#ffdca2",
  },
  {
    id: "atrium",
    index: 1,
    code: "02",
    title: "The Grand Atrium",
    shortLabel: "Atrium",
    eyebrow: "Multi-Level Vault · About Book Author",
    range: [0.08, 0.2],
    anchorProgress: 0.135,
    zSpan: [-11.5, -34.0],
    accentHex: "#ffe1ad",
  },
  {
    id: "research",
    index: 2,
    code: "03",
    title: "The Research Wings",
    shortLabel: "Research",
    eyebrow: "Eight Academic Disciplines",
    range: [0.2, 0.33],
    anchorProgress: 0.265,
    zSpan: [-34.0, -68.0],
    accentHex: "#f7d49c",
  },
  {
    id: "gallery",
    index: 3,
    code: "04",
    title: "The Floating Book Gallery",
    shortLabel: "Gallery",
    eyebrow: "Rotunda Exhibition · Illustrative Previews",
    range: [0.33, 0.46],
    anchorProgress: 0.405,
    zSpan: [-68.0, -90.0],
    accentHex: "#ffd896",
  },
  {
    id: "editorial",
    index: 4,
    code: "05",
    title: "The Editorial Floor",
    shortLabel: "Our Team",
    eyebrow: "Upper Balcony · Leadership & Committees",
    range: [0.46, 0.57],
    anchorProgress: 0.515,
    zSpan: [-90.0, -112.0],
    accentHex: "#f0d3a5",
  },
  {
    id: "chambers",
    index: 5,
    code: "06",
    title: "Seven Publishing Chambers",
    shortLabel: "Process",
    eyebrow: "Editorial Corridor · Stages 01–07",
    range: [0.57, 0.72],
    anchorProgress: 0.64,
    zSpan: [-112.0, -154.0],
    accentHex: "#e8c48a",
  },
  {
    id: "manuscript",
    index: 6,
    code: "07",
    title: "The Manuscript Studio",
    shortLabel: "Publish",
    eyebrow: "Publish With Us · Proposal Submission",
    range: [0.72, 0.82],
    anchorProgress: 0.768,
    zSpan: [-154.0, -174.0],
    accentHex: "#f5d7a6",
  },
  {
    id: "chapters",
    index: 7,
    code: "08",
    title: "The Chapter Gallery",
    shortLabel: "Chapters",
    eyebrow: "Edited Volumes · Call for Chapters",
    range: [0.82, 0.89],
    anchorProgress: 0.855,
    zSpan: [-174.0, -190.0],
    accentHex: "#e6caa0",
  },
  {
    id: "ethics",
    index: 8,
    code: "09",
    title: "The Ethics Archive",
    shortLabel: "Ethics",
    eyebrow: "Integrity · Copyright · Guidelines · FAQs",
    range: [0.89, 0.95],
    anchorProgress: 0.92,
    zSpan: [-190.0, -206.0],
    accentHex: "#d8be98",
  },
  {
    id: "lounge",
    index: 9,
    code: "10",
    title: "The Grand Reading Lounge",
    shortLabel: "Contact",
    eyebrow: "Reading Room · Enquiries & Contact",
    range: [0.95, 1.0],
    anchorProgress: 0.992,
    zSpan: [-206.0, -230.0],
    accentHex: "#ffe6ba",
  },
];

export const WORLD_NAV_ITEMS: readonly WorldNavItem[] = [
  { label: "Home", zoneId: "entrance", targetProgress: 0.0 },
  { label: "About Us", zoneId: "atrium", targetProgress: 0.135 },
  { label: "Books and Subjects", zoneId: "research", targetProgress: 0.265 },
  { label: "Publications", zoneId: "gallery", targetProgress: 0.405 },
  { label: "Our Team", zoneId: "editorial", targetProgress: 0.515 },
  { label: "Publish With Us", zoneId: "manuscript", targetProgress: 0.768 },
  { label: "Call for Chapters", zoneId: "chapters", targetProgress: 0.855 },
  { label: "Author Resources", zoneId: "manuscript", targetProgress: 0.79 },
  { label: "Publication Ethics", zoneId: "ethics", targetProgress: 0.92 },
  { label: "Contact Us", zoneId: "lounge", targetProgress: 0.992 },
];

/**
 * Single continuous Catmull-Rom camera trajectory across ALL 10 zones.
 * Smooth elevation climb up the grand staircase onto the y=6.5m Editorial Floor
 * and graceful descent into the Grand Reading Lounge finale.
 */
export const INFINITE_CAM_POS: readonly (readonly [number, number, number])[] = [
  // Zone 01: Exterior portico -> double wooden doors -> sunlit marble vestibule
  [0.0, 2.55, 13.6],
  [0.0, 2.38, 6.2],
  [0.0, 2.35, 1.1],
  [0.0, 2.34, -2.5],
  [0.0, 2.55, -8.8],
  // Zone 02: Grand Atrium multi-floor reveal & central nave
  [0.85, 3.25, -16.5],
  [-0.7, 3.15, -24.5],
  [0.0, 2.75, -31.8],
  // Zone 03: Eight Research Wings colonnade (subtle lateral sway exposing alcoves)
  [-0.95, 2.55, -39.5],
  [0.95, 2.5, -49.0],
  [-0.75, 2.5, -58.5],
  [0.0, 2.6, -65.5],
  // Zone 04: Floating Book Gallery circular rotunda (raises lookAt so all 5 books float cleanly above bottom card)
  [0.0, 2.95, -70.6],
  [0.0, 2.85, -73.8],
  [0.2, 2.82, -75.8],
  // Zone 05: Ascending grand staircase to upper Editorial Floor bridge (y = 6.5m)
  [0.0, 4.4, -85.5],
  [0.0, 8.75, -93.0],
  [0.55, 8.8, -101.0],
  [0.0, 8.85, -109.0],
  // Zone 06: Seven Publishing Chambers long vaulted corridor
  [-0.4, 8.65, -118.0],
  [0.4, 8.65, -129.0],
  [-0.35, 8.65, -140.0],
  [0.0, 8.65, -150.5],
  // Zone 07: Manuscript Studio
  [0.0, 8.75, -160.0],
  [-0.55, 8.65, -168.5],
  // Zone 08: Chapter Gallery
  [0.35, 8.65, -178.5],
  [0.0, 8.6, -186.5],
  // Zone 09: Ethics Archive (graceful descent through vaulted mezzanine)
  [0.0, 6.2, -193.5],
  [0.0, 5.45, -201.5],
  // Zone 10: Grand Reading Lounge finale (places reading table & open book clearly in center-right above compact card)
  [-0.85, 3.25, -208.5],
  [-0.95, 3.05, -210.8],
  [-0.95, 3.0, -211.8],
];

export const INFINITE_CAM_LOOK: readonly (readonly [number, number, number])[] = [
  // Zone 01
  [0.0, 2.65, 0.0],
  [0.0, 2.35, -3.0],
  [0.0, 2.35, -10.5],
  [0.0, 2.3, -12.5],
  [0.0, 3.3, -24.0],
  // Zone 02
  [-0.25, 3.6, -28.0],
  [0.25, 3.1, -36.5],
  [0.0, 2.5, -45.0],
  // Zone 03
  [0.55, 2.2, -49.5],
  [-0.55, 2.2, -59.0],
  [0.45, 2.2, -68.0],
  [0.0, 2.4, -79.0],
  // Zone 04
  [0.0, 2.75, -81.0],
  [0.0, 2.65, -82.0],
  [0.0, 2.62, -84.0],
  // Zone 05
  [0.0, 6.8, -94.0],
  [0.0, 8.6, -104.0],
  [-0.25, 8.55, -110.0],
  [0.0, 8.65, -122.0],
  // Zone 06
  [0.35, 8.45, -127.0],
  [-0.35, 8.45, -138.0],
  [0.25, 8.45, -149.0],
  [0.0, 8.55, -162.0],
  // Zone 07
  [0.0, 8.45, -170.0],
  [0.25, 8.45, -176.0],
  // Zone 08
  [0.0, 8.45, -187.5],
  [0.0, 7.6, -195.0],
  // Zone 09
  [0.0, 5.4, -203.0],
  [0.0, 4.2, -212.0],
  // Zone 10
  [0.25, 2.25, -222.0],
  [0.35, 2.1, -223.5],
  [0.35, 2.05, -224.5],
];

export function resolveInfiniteZoneIndex(progress: number): number {
  for (let i = INFINITE_ZONES.length - 1; i >= 0; i--) {
    if (progress >= INFINITE_ZONES[i].range[0]) return i;
  }
  return 0;
}

export function resolveActiveChamberIndex(progress: number): number {
  const [start, end] = INFINITE_ZONES[5].range;
  if (progress < start) return -1;
  if (progress > end) return 6;
  const local = (progress - start) / Math.max(0.0001, end - start);
  return Math.min(6, Math.max(0, Math.floor(local * 7)));
}
