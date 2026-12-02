import GlassCard from "./glass-card";

const footerLinks = ["Media kit", "Terms of Service", "Privacy Policy", "Contact guidelines"];

export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-ink/10">
      <div className="mx-auto max-w-4xl px-6 py-16">
        {/* The oversized wordmark below stays bare -- it reads as a graphic
            rather than something you have to be able to read over the stars. */}
        <GlassCard className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2 text-sm font-medium text-ink/60">
            <span>Artfol</span>
            <span aria-hidden="true" className="text-pink-strong">
              +
            </span>
            <span>Artiss</span>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link}
                href="#"
                className="text-sm text-ink/60 transition-colors hover:text-ink"
              >
                {link}
              </a>
            ))}
          </nav>
        </GlassCard>

        <p className="mt-12 text-center font-display text-[20vw] leading-none font-extrabold text-pink-strong sm:text-[11rem]">
          artiss
        </p>
      </div>
    </footer>
  );
}
