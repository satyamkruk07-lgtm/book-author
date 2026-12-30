import { useId } from "react";
import type { CatalogVolume, CoverMotif } from "@/lib/catalog/types";

type SampleCoverArtProps = {
  volume: Pick<
    CatalogVolume,
    | "title"
    | "subtitle"
    | "seriesLabel"
    | "volumeNumber"
    | "discipline"
    | "coverMotif"
    | "palette"
    | "isSamplePlaceholder"
  >;
  className?: string;
  showText?: boolean;
};

function MotifIllustration({
  motif,
  stroke,
}: {
  motif: CoverMotif;
  stroke: string;
}) {
  switch (motif) {
    case "arch":
      return (
        <g fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.62">
          <path d="M58 176V116a42 42 0 0 1 84 0v60" />
          <path d="M70 176V118a30 30 0 0 1 60 0v58" opacity="0.7" />
          <path d="M82 176v-56a18 18 0 0 1 36 0v56" opacity="0.45" />
          <line x1="48" y1="176" x2="152" y2="176" />
          <circle cx="100" cy="116" r="3" fill={stroke} stroke="none" />
        </g>
      );
    case "meridian":
      return (
        <g fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.62">
          <circle cx="100" cy="136" r="42" />
          <ellipse cx="100" cy="136" rx="22" ry="42" opacity="0.7" />
          <ellipse cx="100" cy="136" rx="42" ry="15" opacity="0.55" />
          <line x1="50" y1="136" x2="150" y2="136" opacity="0.5" />
          <line x1="100" y1="86" x2="100" y2="186" opacity="0.5" />
          <circle cx="100" cy="136" r="2.5" fill={stroke} stroke="none" />
        </g>
      );
    case "compass":
      return (
        <g fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.62">
          <circle cx="100" cy="136" r="40" />
          <circle cx="100" cy="136" r="28" opacity="0.55" strokeDasharray="2 3" />
          <polygon points="100,90 108,136 100,182 92,136" opacity="0.8" />
          <polygon points="54,136 100,128 146,136 100,144" opacity="0.55" />
          <circle cx="100" cy="136" r="3" fill={stroke} stroke="none" />
        </g>
      );
    case "column":
      return (
        <g fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.62">
          <line x1="64" y1="98" x2="136" y2="98" />
          <line x1="68" y1="105" x2="132" y2="105" opacity="0.7" />
          <line x1="80" y1="105" x2="80" y2="170" />
          <line x1="93" y1="105" x2="93" y2="170" opacity="0.6" />
          <line x1="107" y1="105" x2="107" y2="170" opacity="0.6" />
          <line x1="120" y1="105" x2="120" y2="170" />
          <line x1="66" y1="170" x2="134" y2="170" opacity="0.7" />
          <line x1="60" y1="177" x2="140" y2="177" />
        </g>
      );
    case "grid":
      return (
        <g fill="none" stroke={stroke} strokeWidth="0.85" opacity="0.58">
          <rect x="60" y="96" width="80" height="80" />
          <line x1="86.6" y1="96" x2="86.6" y2="176" opacity="0.6" />
          <line x1="113.3" y1="96" x2="113.3" y2="176" opacity="0.6" />
          <line x1="60" y1="122.6" x2="140" y2="122.6" opacity="0.6" />
          <line x1="60" y1="149.3" x2="140" y2="149.3" opacity="0.6" />
          <circle cx="100" cy="136" r="18" opacity="0.75" />
        </g>
      );
    case "folios":
      return (
        <g fill="none" stroke={stroke} strokeWidth="0.9" opacity="0.62">
          <rect x="62" y="100" width="54" height="72" opacity="0.45" />
          <rect x="73" y="94" width="54" height="72" opacity="0.68" />
          <rect x="84" y="106" width="54" height="72" />
          <line x1="94" y1="122" x2="128" y2="122" opacity="0.6" />
          <line x1="94" y1="132" x2="122" y2="132" opacity="0.5" />
          <line x1="94" y1="142" x2="126" y2="142" opacity="0.45" />
        </g>
      );
  }
}

export function SampleCoverArt({
  volume,
  className = "",
  showText = true,
}: SampleCoverArtProps) {
  const uid = useId().replace(/:/g, "");
  const gradId = `ba-cover-grad-${uid}`;
  const weaveId = `ba-cover-weave-${uid}`;
  const spineId = `ba-cover-spine-${uid}`;

  const { palette } = volume;

  return (
    <div
      className={`relative aspect-[2/3] w-full overflow-hidden select-none ${className}`}
      style={{ backgroundColor: palette.cloth }}
    >
      <svg
        viewBox="0 0 200 300"
        className="block h-full w-full"
        role="img"
        aria-label={`${volume.title} — ${volume.subtitle}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={palette.cloth} />
            <stop offset="55%" stopColor={palette.cloth} />
            <stop offset="100%" stopColor={palette.clothDeep} />
          </linearGradient>

          <pattern
            id={weaveId}
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 1h4M1 0v4"
              stroke="rgba(255,255,255,0.035)"
              strokeWidth="0.5"
            />
            <path
              d="M0 3h4M3 0v4"
              stroke="rgba(0,0,0,0.06)"
              strokeWidth="0.5"
            />
          </pattern>

          <linearGradient id={spineId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0,0,0,0.38)" />
            <stop offset="40%" stopColor="rgba(255,255,255,0.08)" />
            <stop offset="75%" stopColor="rgba(0,0,0,0.12)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </linearGradient>
        </defs>

        <rect width="200" height="300" fill={`url(#${gradId})`} />
        <rect width="200" height="300" fill={`url(#${weaveId})`} />
        <rect width="12" height="300" fill={`url(#${spineId})`} />

        {/* Double hairline foil frame */}
        <rect
          x="16"
          y="16"
          width="170"
          height="268"
          fill="none"
          stroke={palette.foil}
          strokeWidth="0.7"
          opacity="0.45"
        />
        <rect
          x="20"
          y="20"
          width="162"
          height="260"
          fill="none"
          stroke={palette.foil}
          strokeWidth="0.4"
          opacity="0.24"
        />

        <MotifIllustration motif={volume.coverMotif} stroke={palette.foil} />

        {/* Footer rule */}
        <line
          x1="34"
          y1="246"
          x2="168"
          y2="246"
          stroke={palette.foil}
          strokeWidth="0.6"
          opacity="0.42"
        />
      </svg>

      {showText ? (
        <div
          className="pointer-events-none absolute inset-0 flex flex-col justify-between px-[15%] py-[12%] text-center"
          style={{ color: palette.foil }}
        >
          <div className="space-y-1.5 pt-1">
            <p
              className="font-mono text-[clamp(7px,0.75vw,9px)] uppercase tracking-[0.22em]"
              style={{ color: palette.inkMuted }}
            >
              {volume.seriesLabel} · {volume.volumeNumber}
            </p>
            <h3 className="font-serif text-[clamp(18px,2vw,28px)] font-medium leading-[1.04] tracking-[-0.02em]">
              {volume.title}
            </h3>
            <p
              className="font-serif text-[clamp(10px,0.95vw,12px)] italic leading-snug"
              style={{ color: palette.inkMuted }}
            >
              {volume.discipline}
            </p>
          </div>

          <div className="space-y-1 pb-0.5">
            <p className="font-mono text-[clamp(6.5px,0.68vw,8.5px)] uppercase tracking-[0.24em]">
              Book Author
            </p>
            {volume.isSamplePlaceholder ? (
              <p
                className="font-mono text-[clamp(6px,0.6vw,7.5px)] uppercase tracking-[0.18em]"
                style={{ color: palette.inkMuted }}
              >
                Sample Cover
              </p>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
