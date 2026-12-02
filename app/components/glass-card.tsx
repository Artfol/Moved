"use client";

import { useEffect, useRef, type ReactNode } from "react";

// How far a card has lifted above its layout position by the time its centre
// reaches the top of the viewport. The travel is squared, so it accelerates on
// the way out -- a balloon letting go rather than a layer sliding at a fixed
// rate. Below the middle of the viewport a card sits exactly where it was laid
// out, so nothing drifts while you are reading it.
const DRIFT = 180;

// Travel a card fades in over as it arrives from the bottom. On the way out it
// fades against the drift instead, so the two always finish together.
const RISE = 220;

// Where in the viewport a card starts to fade, as a fraction of its height
// measured from the top: 0.5 is the middle, so a card holds full opacity until
// its centre has risen past the halfway line. Larger values start the fade
// lower down and spread it over more scrolling. This also sets where the drift
// begins, so the lift and the fade stay in step.
const FADE_START = 0.5;

// Shape of the fade. 1 is linear. 2 eases in -- the card barely dims over the
// first half of its travel, then goes quickly -- and higher holds full opacity
// longer still before dropping off a cliff. Below 1 it front-loads instead,
// dimming immediately and trailing off.
const FADE_POWER = 2;

// Lowest opacity a card is allowed to reach. 0 lets it disappear completely;
// raise it to leave the card legible the whole way out.
const FADE_FLOOR = 0;

// The blur plate runs its own, much later fade than the face.
//
// `opacity` composites the blurred backdrop against the unblurred one, so a
// plate at 0.4 reads as a weak blur rather than a fading card. Holding the
// plate at full opacity while the fill and type fade keeps the blur at one
// strength the whole way out; it only gives up over the last stretch, once the
// face is nearly gone, so the card still leaves without a hard edge.
const BLUR_HOLD = 3;

type Card = {
  el: HTMLElement;
  plate: HTMLElement;
  face: HTMLElement;
  lift: number;
  faceOpacity: number;
  plateOpacity: number;
};

const cards = new Set<Card>();
let frame = 0;
let listening = false;
let still = false;

/**
 * Document-space top from the layout tree.
 *
 * This has to come from `offsetTop` rather than a bounding rect: the card's own
 * transform moves its rect, so reading that back would feed the drift into its
 * own input and run away.
 */
function layoutTop(el: HTMLElement) {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

// Every card reads, then every card writes. Interleaving the two would make
// the browser recompute layout once per card instead of once per frame.
function flush() {
  frame = 0;
  const view = document.documentElement.clientHeight;
  const line = view * FADE_START;
  const scroll = window.scrollY;

  for (const card of cards) {
    const height = card.el.offsetHeight;
    const top = layoutTop(card.el) - scroll;

    // 0 while the card's centre is at or below the fade line, 1 once that
    // centre has risen to the top of the viewport.
    const away = Math.max(0, Math.min(1, (line - (top + height / 2)) / line));
    const arriving = (view - top) / RISE;
    const curve = Math.pow(away, FADE_POWER);

    // Whichever of the two fades is further along wins, so a short card near
    // the top of a tall viewport can't be arriving and leaving at once.
    const shown = Math.max(0, Math.min(1, 1 - curve, arriving));

    card.lift = -DRIFT * curve;
    card.faceOpacity = FADE_FLOOR + (1 - FADE_FLOOR) * shown;
    card.plateOpacity = Math.min(1, card.faceOpacity * BLUR_HOLD);
  }

  for (const card of cards) {
    card.face.style.opacity = `${card.faceOpacity}`;
    card.plate.style.opacity = `${card.plateOpacity}`;
    if (still) continue;
    // Translate only: a scale here would change the type size as the card
    // leaves, which reads as the text resizing rather than the card moving.
    card.el.style.transform = `translate3d(0, ${card.lift.toFixed(2)}px, 0)`;
  }
}

function onScroll() {
  if (!frame) frame = requestAnimationFrame(flush);
}

function track(card: Card) {
  cards.add(card);
  if (!listening) {
    still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    listening = true;
  }
  flush();
  return () => {
    cards.delete(card);
  };
}

/**
 * A semi-opaque panel over the parallax backdrop that drifts up and fades out
 * as it leaves the top of the viewport, and fades in on its way up from the
 * bottom. The blur behind it holds its strength through the fade.
 *
 * Three nodes, because each has to be driven separately:
 *   - the outer node carries the drift and nothing else. No opacity on it, so
 *     it never becomes a backdrop root and cuts the plate off from the page
 *     painted behind the card;
 *   - the plate carries `backdrop-filter`, sized to the face and clipped to
 *     the same radius;
 *   - the face carries the fill, padding and content, and takes `className`.
 *
 * `className` sizes the card, so a card that shrink-wraps needs the same width
 * on the outer node via `wrapperClassName` -- the plate is absolute to that
 * node, and would otherwise spread wider than the face it sits behind.
 *
 * One scroll listener drives every card on the page.
 */
export default function GlassCard({
  children,
  className = "",
  id,
  radius = "rounded-2xl",
  wrapperClassName = "",
}: {
  children: ReactNode;
  className?: string;
  /** Scroll anchor, so the header nav can link straight to a card. */
  id?: string;
  radius?: string;
  wrapperClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const plate = plateRef.current;
    const face = faceRef.current;
    if (!el || !plate || !face) return;
    return track({ el, plate, face, lift: 0, faceOpacity: 1, plateOpacity: 1 });
  }, []);

  return (
    <div
      ref={ref}
      id={id}
      className={`relative scroll-mt-24 ${wrapperClassName}`}
      style={{ willChange: "transform" }}
    >
      <div
        ref={plateRef}
        aria-hidden="true"
        className={`absolute inset-0 backdrop-blur-xl ${radius}`}
        style={{ willChange: "opacity" }}
      />
      <div
        ref={faceRef}
        className={`relative ${radius} ${className}`}
        style={{ willChange: "opacity" }}
      >
        {children}
      </div>
    </div>
  );
}
