"use client";

import { LIBRARY_ZONES } from "./library-data";
import styles from "./LibraryWorld.module.css";

export type ScrollProgressProps = {
  activeZoneIndex: number;
  progressRef: React.RefObject<HTMLDivElement | null>;
  onJumpToZone: (progress: number) => void;
};

/**
 * Fixed antique-gold scroll progress rail + zone readout + clickable jump pips.
 * Fill bar width is updated directly via DOM ref (or CSS transform) without
 * React re-renders per scroll frame.
 */
export function ScrollProgress({
  activeZoneIndex,
  progressRef,
  onJumpToZone,
}: ScrollProgressProps) {
  const activeZone = LIBRARY_ZONES[activeZoneIndex] ?? LIBRARY_ZONES[0];

  return (
    <aside
      className={styles.progressHud}
      aria-label="Library scroll progress and zone navigation"
    >
      <div className={styles.progressMeta}>
        <span className={styles.progressCode}>
          {activeZone.code} / 0{LIBRARY_ZONES.length}
        </span>
        <span className={styles.progressLabel}>{activeZone.label}</span>
      </div>

      <div className={styles.progressTrack} aria-hidden="true">
        <div ref={progressRef} className={styles.progressFill} />
      </div>

      <div className={styles.zonePips} role="group" aria-label="Jump to library zone">
        {LIBRARY_ZONES.map((zone) => {
          const isCurrent = zone.index === activeZoneIndex;
          return (
            <button
              key={zone.id}
              type="button"
              className={`${styles.zonePip} ${isCurrent ? styles.zonePipActive : ""}`}
              aria-label={`Jump to Zone ${zone.code}: ${zone.label}`}
              aria-current={isCurrent ? "step" : undefined}
              onClick={() => onJumpToZone(zone.anchorProgress)}
            >
              <span className={styles.zonePipDot} aria-hidden="true" />
              <span className={styles.zonePipText}>{zone.shortLabel}</span>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
