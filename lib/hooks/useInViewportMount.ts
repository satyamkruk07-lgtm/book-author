"use client";

import { useEffect, useRef, useState, type RefObject } from "react";

export type UseInViewportMountOptions = {
  /** IntersectionObserver root margin for pre-mounting ahead of scroll. */
  rootMargin?: string;
  /** Intersection ratio threshold. */
  threshold?: number;
  /**
   * When true, `hasEntered` stays true once intersected (recommended for heavy
   * WebGL scenes like BookshelfScene to avoid repeated PMREM re-bakes).
   */
  once?: boolean;
};

export type InViewportMountState<T extends HTMLElement> = {
  ref: RefObject<T | null>;
  /** True once the element has entered the observer margin (sticky if `once`). */
  hasEntered: boolean;
  /** Live intersection state. */
  isInViewport: boolean;
  /** Live tab visibility state (`!document.hidden`). */
  isPageVisible: boolean;
  /** Combined convenience flag: safe to mount / actively animate. */
  shouldRender: boolean;
};

export function useInViewportMount<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewportMountOptions = {},
): InViewportMountState<T> {
  const { rootMargin = "250px 0px", threshold = 0, once = true } = options;
  const ref = useRef<T | null>(null);
  const [hasEntered, setHasEntered] = useState(false);
  const [isInViewport, setIsInViewport] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);

  useEffect(() => {
    const handleVisibilityChange = () => {
      setIsPageVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const element = ref.current;
    if (!element) {
      return () => {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    }

    if (typeof IntersectionObserver === "undefined") {
      const frame = window.requestAnimationFrame(() => {
        setHasEntered(true);
        setIsInViewport(true);
      });
      return () => {
        window.cancelAnimationFrame(frame);
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const intersecting = entry.isIntersecting;
        setIsInViewport(intersecting);
        if (intersecting) {
          setHasEntered(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setHasEntered(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [once, rootMargin, threshold]);

  const shouldRender = once ? hasEntered : isInViewport && isPageVisible;

  return {
    ref,
    hasEntered,
    isInViewport,
    isPageVisible,
    shouldRender,
  };
}
