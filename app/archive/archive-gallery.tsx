"use client";

import { useCallback, useEffect, useRef, useState } from "react";

// Each entry is one slide: a square image in the centre column, with its
// heading and copy on the right and a tick on the left-hand timeline.
// `image` is optional — without one the slide shows a tone-block placeholder,
// same convention as the announcement page.
const slides: {
  year: string;
  heading: string;
  text: string;
  image?: string;
}[] = [
  {
    year: "2020",
    heading: "Artfol as an idea",
    text: "After a decade on Instagram, a passion project starts taking shape: a social platform built for artists, where challenges and discovery aren't at the mercy of an algorithm.",
  },
  {
    year: "2021",
    heading: "Artfol launches",
    text: "Artfol goes live, with art challenges and chronological feeds at its heart.",
  },
  {
    year: "2021",
    heading: "The first challenges",
    text: "Community challenges find their footing, and the first regulars start showing up week after week.",
  },
  {
    year: "2022",
    heading: "Artfol Web",
    text: "Artfol comes to the browser, so your work is no longer confined to a phone screen.",
  },
  {
    year: "2022",
    heading: "Closed beta",
    text: "A small group of artists gets early access to the web experience and sends back the notes that shaped it.",
  },
  {
    year: "2023",
    heading: "Foley joins Artfol",
    text: "Foley arrives as Artfol's mascot, and the community grows past 500,000 registered artists.",
  },
  {
    year: "2024",
    heading: "A brand new app",
    text: "A rebuilt Artfol app ships, faster and easier to move around, with XP-Pen joining as an advertiser.",
  },
  {
    year: "2025",
    heading: "The Global Comic Awards",
    text: "Artfol hosts the Global Comic Awards, celebrating comic artists from across the community.",
  },
  {
    year: "2026",
    heading: "More events, more brands",
    text: "Lollipopins, Clip Studio Paint and Vograce join Artfol to host events and campaigns through the year.",
  },
  {
    year: "2027",
    heading: "The move to artiss.com",
    text: "One platform to share your work, grow an audience and earn from what you make.",
  },
];

// Brand tones the placeholder squares cycle through.
const TONES = ["bg-pink", "bg-periwinkle", "bg-cream", "bg-yellow"];

/** The long, thin arrow from the reference: a full-width rule with a head. */
function Arrow({
  direction,
  disabled,
  onClick,
  label,
}: {
  direction: "prev" | "next";
  disabled: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={`group block w-20 py-3 transition-opacity ${
        disabled ? "cursor-default opacity-25" : "hover:opacity-60"
      }`}
    >
      <svg
        viewBox="0 0 80 12"
        fill="none"
        aria-hidden="true"
        className={`w-full ${direction === "prev" ? "" : "rotate-180"}`}
      >
        <path
          d="M80 6H1M1 6l6-5M1 6l6 5"
          stroke="currentColor"
          strokeWidth="1"
          strokeLinecap="square"
        />
      </svg>
    </button>
  );
}

export default function ArchiveGallery() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);
  // True while a programmatic scroll is in flight. The wheel handler ignores
  // events until it clears, so one gesture moves exactly one slide even
  // though a trackpad flick fires dozens of events.
  const animating = useRef(false);
  // Mirrors `active` so the wheel and key handlers can read the current slide
  // without being torn down and rebound on every change.
  const activeRef = useRef(0);
  activeRef.current = active;

  // The slide nearest the middle of the scroller wins. An observer keyed to a
  // thin band across the centre keeps the timeline and copy in step with the
  // scroll without fighting the user's momentum.
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const i = slideRefs.current.indexOf(
              entry.target as HTMLDivElement,
            );
            if (i !== -1) setActive(i);
          }
        }
      },
      { root, rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    for (const el of slideRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Scrolling is always driven through here, so the lock covers the arrows
  // and the timeline as well as the wheel.
  const goTo = useCallback((i: number) => {
    const index = Math.max(0, Math.min(slides.length - 1, i));
    const target = slideRefs.current[index];
    const root = scrollerRef.current;
    if (!target || !root) return;

    animating.current = true;
    setActive(index);
    target.scrollIntoView({ behavior: "smooth", block: "center" });

    // Release once the scroller goes quiet. `scrollend` isn't everywhere yet,
    // so a settle timer doubles as the fallback and as the floor on how fast
    // repeated flicks can advance.
    let settle: ReturnType<typeof setTimeout>;
    const release = () => {
      clearTimeout(settle);
      root.removeEventListener("scroll", onScroll);
      animating.current = false;
    };
    const onScroll = () => {
      clearTimeout(settle);
      settle = setTimeout(release, 120);
    };
    root.addEventListener("scroll", onScroll, { passive: true });
    settle = setTimeout(release, 700);
  }, []);

  // One wheel gesture, one slide. The scroller's own scrolling is suppressed
  // on pointer devices; touch still scrolls natively and snaps.
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const onWheel = (e: WheelEvent) => {
      // Only take over the wheel in the desktop layout, where the centre
      // column is its own viewport-height scroller.
      if (!window.matchMedia("(min-width: 1024px)").matches) return;

      const delta = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (!delta) return;

      const next = activeRef.current + (delta > 0 ? 1 : -1);
      // Let the page have the gesture at either end rather than trapping it.
      if (next < 0 || next >= slides.length) return;

      e.preventDefault();
      if (animating.current) return;
      goTo(next);
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, [goTo]);

  // Arrow keys and Page Up/Down move a slide at a time too.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const step =
        e.key === "ArrowDown" || e.key === "PageDown"
          ? 1
          : e.key === "ArrowUp" || e.key === "PageUp"
            ? -1
            : 0;
      if (!step || animating.current) return;
      e.preventDefault();
      goTo(activeRef.current + step);
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  const current = slides[active];

  return (
    <div className="flex-1 bg-white text-ink">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:px-10 lg:h-screen lg:grid-cols-[auto_minmax(0,1fr)_22rem] lg:items-center lg:gap-16 lg:py-0">
        {/* Timeline — one tick per slide, the active one filled in. */}
        <nav aria-label="Archive timeline" className="hidden lg:block">
          <ol className="space-y-4">
            {slides.map(({ year, heading }, i) => {
              const isActive = i === active;
              return (
                <li key={`${year}-${heading}`}>
                  <button
                    type="button"
                    onClick={() => goTo(i)}
                    aria-current={isActive ? "true" : undefined}
                    className="group flex items-center gap-3 text-left"
                  >
                    <span
                      aria-hidden="true"
                      className={`h-px transition-all ${
                        isActive ? "w-8 bg-ink" : "w-4 bg-ink/25 group-hover:bg-ink/50"
                      }`}
                    />
                    <span
                      className={`text-xs tracking-[0.18em] transition-colors ${
                        isActive
                          ? "text-ink"
                          : "text-ink/35 group-hover:text-ink/60"
                      }`}
                    >
                      {year}
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* The images — the only thing that scrolls on desktop. */}
        <div
          ref={scrollerRef}
          className="flex flex-col items-center gap-8 lg:h-screen lg:snap-y lg:snap-mandatory lg:overflow-y-auto lg:py-[calc(50vh-18rem)] lg:[scrollbar-width:none] lg:[&::-webkit-scrollbar]:hidden"
        >
          {slides.map(({ year, heading, image }, i) => (
            <div
              key={`${year}-${heading}`}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              className="w-full max-w-md shrink-0 lg:snap-center"
            >
              {image ? (
                <img
                  src={image}
                  alt={heading}
                  className="aspect-square w-full rounded-3xl object-cover"
                />
              ) : (
                <div
                  className={`flex aspect-square w-full items-center justify-center rounded-3xl ${
                    TONES[i % TONES.length]
                  }`}
                >
                  <span className="text-sm tracking-wide text-ink/50 italic">
                    image
                  </span>
                </div>
              )}

              {/* Below each image on small screens, where the right-hand
                  column is stacked out of view. */}
              <div className="mt-5 lg:hidden">
                <h2 className="font-display text-2xl tracking-tight">
                  {heading}
                </h2>
                <p className="mt-2 text-[17px] leading-7 text-ink/70">
                  {slides[i].text}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Copy for the slide in view, with the arrows under it. */}
        <div className="hidden lg:block">
          <p className="text-xs tracking-[0.25em] text-ink/40 uppercase">
            {current.year}
          </p>
          <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight">
            {current.heading}
          </h2>
          <p className="mt-5 text-[19px] leading-8 text-ink/70">
            {current.text}
          </p>

          <div className="mt-10 flex items-center gap-6">
            <Arrow
              direction="prev"
              label="Previous"
              disabled={active === 0}
              onClick={() => goTo(active - 1)}
            />
            <Arrow
              direction="next"
              label="Next"
              disabled={active === slides.length - 1}
              onClick={() => goTo(active + 1)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
