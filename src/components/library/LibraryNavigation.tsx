"use client";

import { useId, useState } from "react";
import {
  LIBRARY_NAV_ITEMS,
  LIBRARY_ZONES,
  type LibraryNavItem,
} from "./library-data";
import styles from "./LibraryWorld.module.css";

export type LibraryNavigationProps = {
  activeZoneIndex: number;
  onNavigateProgress: (progress: number) => void;
  onOpenProposal: () => void;
  onPlannedNotice: (label: string, zone: string) => void;
};

export function LibraryNavigation({
  activeZoneIndex,
  onNavigateProgress,
  onOpenProposal,
  onPlannedNotice,
}: LibraryNavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const uid = useId().replace(/:/g, "");
  const menuId = `ba-library-menu-${uid}`;
  const activeZoneId = LIBRARY_ZONES[activeZoneIndex]?.id;

  const handleSelect = (item: LibraryNavItem) => {
    setMenuOpen(false);
    if (item.status === "active" && typeof item.targetProgress === "number") {
      onNavigateProgress(item.targetProgress);
      return;
    }
    if (item.status === "proposal") {
      onOpenProposal();
      return;
    }
    onPlannedNotice(item.label, item.plannedZone ?? "Upcoming Zone");
  };

  return (
    <>
      <header className={styles.navbar}>
        <button
          type="button"
          className={styles.brandBtn}
          aria-label="Return to Grand Library Entrance"
          onClick={() => {
            setMenuOpen(false);
            onNavigateProgress(0);
          }}
        >
          <span className={styles.brandWord}>Book Author</span>
          <span className={styles.brandSub}>Academic Publishing House</span>
        </button>

        <nav className={styles.desktopNav} aria-label="Library navigation">
          {LIBRARY_NAV_ITEMS.slice(0, 6).map((item) => {
            const isCurrent = item.zoneId && item.zoneId === activeZoneId;
            return (
              <button
                key={item.label}
                type="button"
                className={[
                  styles.navItem,
                  isCurrent ? styles.navItemActive : "",
                  item.status === "planned" ? styles.navItemPlanned : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-current={isCurrent ? "location" : undefined}
                onClick={() => handleSelect(item)}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className={styles.navRight}>
          <button
            type="button"
            className={styles.navCta}
            onClick={onOpenProposal}
          >
            Submit Proposal
          </button>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Close library menu" : "Open library menu"}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span
              className={`${styles.menuGlyph} ${menuOpen ? styles.menuGlyphOpen : ""}`}
              aria-hidden="true"
            />
          </button>
        </div>
      </header>

      {/* Full Library Directory Drawer (lists all 9 requested nav items) */}
      <nav
        id={menuId}
        className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ""}`}
        aria-label="Complete library directory"
        inert={!menuOpen ? true : undefined}
      >
        <div className={styles.drawerInner}>
          <p className={styles.drawerEyebrow}>Library Directory · 3 of 8 Zones Live</p>
          <ul className={styles.drawerList}>
            {LIBRARY_NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <button
                  type="button"
                  className={styles.drawerLink}
                  onClick={() => handleSelect(item)}
                >
                  <span>{item.label}</span>
                  <span className={styles.drawerTag}>
                    {item.status === "active"
                      ? `Live · ${item.zoneId}`
                      : item.status === "proposal"
                        ? "Preview Dialog"
                        : item.plannedZone}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}
