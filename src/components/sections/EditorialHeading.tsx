"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import styles from "./EditorialHeading.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export type EditorialTitleLine = {
  text: string;
  italic?: boolean;
  accent?: boolean;
};

export type EditorialHeadingProps = {
  id?: string;
  eyebrow?: string;
  catalogTag?: string;
  title: string | readonly EditorialTitleLine[];
  subtitle?: string;
  description?: string;
  as?: "h1" | "h2" | "h3";
  size?: "display" | "section" | "compact";
  align?: "left" | "center";
  theme?: "ivory" | "obsidian";
  rule?: "bottom" | "top" | "both" | "none";
  className?: string;
  disableAnimation?: boolean;
};

const SIZE_CLASS: Record<NonNullable<EditorialHeadingProps["size"]>, string> = {
  display: styles.sizeDisplay,
  section: styles.sizeSection,
  compact: styles.sizeCompact,
};

const ALIGN_CLASS: Record<NonNullable<EditorialHeadingProps["align"]>, string> =
  {
    left: styles.alignLeft,
    center: styles.alignCenter,
  };

const THEME_CLASS: Record<NonNullable<EditorialHeadingProps["theme"]>, string> =
  {
    ivory: styles.themeIvory,
    obsidian: styles.themeObsidian,
  };

export function EditorialHeading({
  id,
  eyebrow,
  catalogTag,
  title,
  subtitle,
  description,
  as: HeadingTag = "h2",
  size = "section",
  align = "left",
  theme = "ivory",
  rule = "bottom",
  className = "",
  disableAnimation = false,
}: EditorialHeadingProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  const lines: readonly EditorialTitleLine[] =
    typeof title === "string" ? [{ text: title }] : title;

  const showTopRule = rule === "top" || rule === "both";
  const showBottomRule = rule === "bottom" || rule === "both";
  const showMetaRow = Boolean(eyebrow || catalogTag);

  useGSAP(
    () => {
      if (disableAnimation || !rootRef.current) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const container = rootRef.current;
        if (!container) return;

        const metaItems = container.querySelectorAll<HTMLElement>(
          "[data-eh-meta]",
        );
        const lineItems = container.querySelectorAll<HTMLElement>(
          "[data-eh-line]",
        );
        const copyItems = container.querySelectorAll<HTMLElement>(
          "[data-eh-copy]",
        );
        const ruleAccents = container.querySelectorAll<HTMLElement>(
          "[data-eh-rule-accent]",
        );

        const tl = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: container,
            start: "top 88%",
            once: true,
          },
        });

        if (ruleAccents.length > 0) {
          tl.from(
            ruleAccents,
            {
              scaleX: 0,
              duration: 0.85,
              ease: "power2.out",
              stagger: 0.1,
              clearProps: "transform",
            },
            0,
          );
        }

        if (metaItems.length > 0) {
          tl.from(
            metaItems,
            {
              y: 10,
              opacity: 0,
              duration: 0.65,
              stagger: 0.06,
              clearProps: "transform,opacity",
            },
            0.04,
          );
        }

        if (lineItems.length > 0) {
          tl.from(
            lineItems,
            {
              yPercent: 108,
              opacity: 0,
              duration: 0.88,
              stagger: 0.09,
              clearProps: "transform,opacity",
            },
            0.1,
          );
        }

        if (copyItems.length > 0) {
          tl.from(
            copyItems,
            {
              y: 14,
              opacity: 0,
              duration: 0.72,
              stagger: 0.09,
              clearProps: "transform,opacity",
            },
            0.24,
          );
        }
      });

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef, dependencies: [disableAnimation] },
  );

  const rootClassName = [
    styles.root,
    THEME_CLASS[theme],
    SIZE_CLASS[size],
    ALIGN_CLASS[align],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={rootRef} id={id} className={rootClassName}>
      <div className={styles.inner}>
        {showTopRule ? (
          <div className={`${styles.ruleTrack} ${styles.ruleTop}`} aria-hidden="true">
            <span className={styles.ruleAccent} data-eh-rule-accent="" />
          </div>
        ) : null}

        {showMetaRow ? (
          <div className={styles.metaRow}>
            {eyebrow ? (
              <p className={styles.eyebrow} data-eh-meta="">
                {align === "left" ? (
                  <span className={styles.eyebrowDash} aria-hidden="true" />
                ) : null}
                <span>{eyebrow}</span>
              </p>
            ) : null}

            {align === "center" && eyebrow && catalogTag ? (
              <span
                className={styles.metaSeparator}
                aria-hidden="true"
                data-eh-meta=""
              />
            ) : null}

            {catalogTag ? (
              <span className={styles.catalogTag} data-eh-meta="">
                {catalogTag}
              </span>
            ) : null}
          </div>
        ) : null}

        <HeadingTag className={styles.heading}>
          {lines.map((line, index) => {
            const lineClasses = [
              styles.lineText,
              line.italic ? styles.lineItalic : "",
              line.accent ? styles.lineAccent : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <span key={`${index}-${line.text}`} className={styles.lineMask}>
                <span className={lineClasses} data-eh-line="">
                  {line.text}
                </span>
              </span>
            );
          })}
        </HeadingTag>

        {subtitle ? (
          <p className={styles.subtitle} data-eh-copy="">
            {subtitle}
          </p>
        ) : null}

        {description ? (
          <p className={styles.description} data-eh-copy="">
            {description}
          </p>
        ) : null}

        {showBottomRule ? (
          <div className={`${styles.ruleTrack} ${styles.ruleBottom}`} aria-hidden="true">
            <span className={styles.ruleAccent} data-eh-rule-accent="" />
          </div>
        ) : null}
      </div>
    </div>
  );
}
