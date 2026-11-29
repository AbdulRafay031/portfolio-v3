"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

export function LenisProvider({ children }: { children: React.ReactNode }) {
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ smoothWheel: true, lerp: 0.08, wheelMultiplier: 0.9, touchMultiplier: 1 });
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time);
      rafId.current = window.requestAnimationFrame(raf);
    };

    rafId.current = window.requestAnimationFrame(raf);

    return () => {
      if (rafId.current) window.cancelAnimationFrame(rafId.current);
      lenis.off("scroll", ScrollTrigger.update);
      lenis.destroy();
    };
  }, []);

  return children;
}

