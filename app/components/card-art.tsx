import type { ReactNode } from "react";
import { tones, type Tone } from "./ui";

/**
 * Where the art sits relative to the card's copy.
 *
 * `below` and `above` run the art the full width of the card. `left` and
 * `right` split the card in two from the `sm` breakpoint up; below that they
 * stack, because a half-width image on a phone is too small to be worth the
 * room it takes.
 */
export type ArtLayout = "below" | "above" | "left" | "right";

export type Art = {
  layout: ArtLayout;
  tone: Tone;
  /** Tailwind aspect utility. Drives the height, so no fixed sizes anywhere. */
  ratio?: string;
  /** Overrides the auto-generated label on the placeholder. */
  label?: string;
};

// One row of classes per layout, so a layout is a data change rather than a
// different branch of JSX.
//
// `left` keeps the copy first in the DOM and flips the row visually, so the
// reading and tab order stay the same whichever side the art lands on.
const LAYOUTS: Record<ArtLayout, { row: string; copy: string; art: string }> = {
  below: { row: "flex flex-col gap-6", copy: "", art: "w-full" },
  above: { row: "flex flex-col-reverse gap-6", copy: "", art: "w-full" },
  right: {
    row: "flex flex-col gap-6 sm:flex-row sm:items-start",
    copy: "sm:flex-1",
    art: "sm:w-1/2 sm:shrink-0",
  },
  left: {
    row: "flex flex-col gap-6 sm:flex-row-reverse sm:items-start",
    copy: "sm:flex-1",
    art: "sm:w-1/2 sm:shrink-0",
  },
};

const DEFAULT_RATIO = "aspect-[16/9]";

/**
 * Stand-in for real art: a flat tone block at a fixed ratio, labelled with the
 * layout it is demonstrating so the variants are telling apart on the page.
 *
 * Swapping this for an <Image> later means changing only this function -- the
 * layout classes come from the frame around it.
 */
export function CardArt({
  art,
  className = "",
}: {
  art: Art;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center overflow-hidden rounded-xl ${
        art.ratio ?? DEFAULT_RATIO
      } ${tones[art.tone]} ${className}`}
    >
      <span className="rounded-lg border border-dashed border-current/30 px-4 py-2 text-xs font-medium tracking-wide opacity-70">
        {art.label ?? `art · ${art.layout}`}
      </span>
    </div>
  );
}

/**
 * Wraps a card's copy and places its art around it. With no `art` it renders
 * the copy untouched, so cards that don't want an image cost nothing.
 */
export function CardBody({
  art,
  children,
}: {
  art?: Art;
  children: ReactNode;
}) {
  if (!art) return <>{children}</>;

  const frame = LAYOUTS[art.layout];

  return (
    <div className={frame.row}>
      {/* `min-w-0` so a long unbroken word in the copy can't push the art
          column past its half and break the split. */}
      <div className={`min-w-0 ${frame.copy}`}>{children}</div>
      <CardArt art={art} className={frame.art} />
    </div>
  );
}
