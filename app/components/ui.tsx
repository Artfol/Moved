import type { ReactNode } from "react";

export const tones = {
  cream: "bg-cream text-cream-ink",
  pink: "bg-pink text-pink-ink",
  periwinkle: "bg-periwinkle text-periwinkle-ink",
  yellow: "bg-yellow text-yellow-ink",
} as const;

export type Tone = keyof typeof tones;

export function PlaceholderBlock({
  label,
  tone,
  className = "",
}: {
  label: string;
  tone: Tone;
  className?: string;
}) {
  return (
    <div
      className={`flex min-h-48 w-full items-center justify-center rounded-[28px] p-8 sm:min-h-64 ${tones[tone]} ${className}`}
    >
      <div className="rounded-xl border border-dashed border-current/30 px-5 py-3 text-center text-sm font-medium opacity-70">
        {label}
      </div>
    </div>
  );
}

/**
 * Minimal inline markup for the letter copy: `**bold**` becomes a <strong> and
 * nothing else is interpreted. Lets the letter stay an array of plain strings
 * rather than JSX, while still letting a phrase carry emphasis.
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Note({ children }: { children: ReactNode }) {
  return (
    <p className="text-[15px] leading-6 font-medium text-yellow-ink">
      <span className="highlight-note">{children}</span>
    </p>
  );
}

export function Pill({
  tone,
  className = "",
  children,
}: {
  tone: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-4 py-1.5 text-sm font-semibold ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 text-sm font-semibold tracking-wide text-pink-strong uppercase">
      {children}
    </p>
  );
}
