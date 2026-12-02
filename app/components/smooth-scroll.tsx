"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

// Lenis intercepts wheel/touch input and drives the real window scroll
// position through an easing curve, so a flick keeps gliding and settles
// softly instead of stopping dead. Because it moves the native scrollY,
// everything that listens to `scroll` (the parallax backdrop) works
// unchanged. Renders nothing; mounted once in the root layout.
export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      // How long a flick takes to settle. Higher = floatier.
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      // Smooth the in-page anchor links (#faq, #waitlist) too.
      anchors: true,
    });

    let frame = requestAnimationFrame(function raf(time) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
