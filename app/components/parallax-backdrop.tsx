"use client";

import { useEffect, useRef } from "react";

// The stars tile repeats, so wrapping the offset by the tile height keeps the
// layer drifting forever without ever running out of image.
const STAR_TILE = 1100;
const STAR_SPEED = 0.25;

// The clouds are a single scene pinned to the horizon. The art fades to white
// at its top edge and the page is white, so sinking it past the bottom of the
// viewport drops the horizon without leaving a visible seam; the deep orange
// below the fold means the upward drift can never open a gap underneath.
const CLOUD_SPEED = 0.08;
const CLOUD_TRAVEL = 160;
const CLOUD_SINK = 300;

export default function ParallaxBackdrop() {
  const cloudsRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;

    const draw = () => {
      frame = 0;
      const y = window.scrollY;

      if (starsRef.current) {
        const offset = -((y * STAR_SPEED) % STAR_TILE);
        starsRef.current.style.transform = `translate3d(0, ${offset}px, 0)`;
      }
      if (cloudsRef.current) {
        const lift = Math.min(y * CLOUD_SPEED, CLOUD_TRAVEL);
        cloudsRef.current.style.transform = `translate3d(0, ${-lift}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Layer 1 — clouds, slowest. */}
      <div
        ref={cloudsRef}
        className="absolute inset-x-0 will-change-transform"
        style={{ bottom: -CLOUD_SINK }}
      >
        <img
          src="/images/clouds_clouds.png"
          alt=""
          className="w-full"
        />
      </div>

      {/* Layer 2 — stars, mid speed, in front of the clouds. */}
      <div
        ref={starsRef}
        className="absolute inset-x-0 will-change-transform"
        style={{
          top: -STAR_TILE,
          height: `calc(100% + ${STAR_TILE * 2}px)`,
          backgroundImage: "url(/images/clouds_stars.png)",
          backgroundRepeat: "repeat",
          backgroundSize: `1600px ${STAR_TILE}px`,
        }}
      />
    </div>
  );
}
