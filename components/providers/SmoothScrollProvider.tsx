"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  type ReactNode,
} from "react";

type SmoothScrollContextValue = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: { offset?: number; duration?: number; immediate?: boolean },
  ) => void;
  pause: () => void;
  resume: () => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

export function useSmoothScroll(): SmoothScrollContextValue | null {
  return useContext(SmoothScrollContext);
}

type SmoothScrollProviderProps = {
  children: ReactNode;
};

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pausedByConsumerRef = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    const teardown = () => {
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
        rafCallback = null;
      }
      if (lenis) {
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        lenis = null;
      }
      lenisRef.current = null;
    };

    const init = () => {
      teardown();

      if (motionQuery.matches) {
        ScrollTrigger.refresh();
        return;
      }

      const instance = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.2,
      });

      lenis = instance;
      lenisRef.current = instance;

      instance.on("scroll", ScrollTrigger.update);

      const onTick = (timeSeconds: number) => {
        if (!document.hidden && !pausedByConsumerRef.current) {
          instance.raf(timeSeconds * 1000);
        }
      };

      rafCallback = onTick;
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);

      if (document.hidden || pausedByConsumerRef.current) {
        instance.stop();
      }
    };

    const handleVisibilityChange = () => {
      if (!lenis) return;
      if (document.hidden || pausedByConsumerRef.current) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };

    const handleMotionChange = () => {
      init();
    };

    init();
    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleMotionChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleMotionChange);
      teardown();
    };
  }, []);

  const scrollTo = useCallback<SmoothScrollContextValue["scrollTo"]>(
    (target, options) => {
      const lenis = lenisRef.current;
      if (lenis) {
        lenis.scrollTo(target, {
          offset: options?.offset ?? 0,
          duration: options?.duration ?? 1.1,
          immediate: options?.immediate ?? false,
        });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target + (options?.offset ?? 0), behavior: "auto" });
      } else if (typeof target === "string") {
        const el = document.querySelector<HTMLElement>(target);
        if (el) {
          el.scrollIntoView({ behavior: "auto" });
        }
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: "auto" });
      }
    },
    [],
  );

  const pause = useCallback(() => {
    pausedByConsumerRef.current = true;
    lenisRef.current?.stop();
  }, []);

  const resume = useCallback(() => {
    pausedByConsumerRef.current = false;
    if (!document.hidden) {
      lenisRef.current?.start();
    }
  }, []);

  const value = useMemo<SmoothScrollContextValue>(
    () => ({ scrollTo, pause, resume }),
    [scrollTo, pause, resume],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
