// Each href matches an `id` on a card in the letter (see page.tsx), apart from
// #faq and #waitlist, which are section ids.
const navLinks = [
  { href: "#story", label: "Our story" },
  { href: "#what-you-gain", label: "What's new" },
  { href: "#account", label: "Your account" },
  { href: "#timeline", label: "Timeline" },
  { href: "#faq", label: "FAQ" },
];

// Plain `.glass-bar`, not a <GlassCard>: the bar is sticky, so it never leaves
// the viewport to fade out of.
export default function SiteHeader() {
  return (
    <header className="glass-bar sticky top-0 z-50">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <span>Artfol</span>
          <span aria-hidden="true" className="text-pink-strong">
            +
          </span>
          <span>Artiss</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/60 transition-colors hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#feedback"
          className="shrink-0 rounded-full bg-yellow px-4 py-2 text-sm font-semibold text-yellow-ink transition-transform hover:scale-105"
        >
          Give feedback
        </a>
      </div>
    </header>
  );
}
