"use client";

import { useState } from "react";

// Editorial accordion for the v2 FAQ: hairline rules instead of the glass card
// used on the root page, and one answer open at a time. The plus icon rotates
// 45° into an X; the answer expands via a 0fr→1fr grid row so it animates to
// its natural height without measuring it.
type FaqItem = {
  question: string;
  answer: string;
  link?: { label: string; href: string };
};

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    // The negative top margin cancels the first row's py-5 so the first
    // question lines up with the "FAQ" heading in the left column.
    <dl className="-mt-5 divide-y divide-ink/10">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        return (
          <div key={item.question}>
            <dt>
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : index)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left"
              >
                <span className="text-[19px] leading-8 font-semibold">
                  {item.question}
                </span>
                <span
                  aria-hidden="true"
                  className={`shrink-0 text-ink/40 transition-transform duration-300 ease-out group-hover:text-ink ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  <svg viewBox="0 0 14 14" fill="none" className="size-4">
                    <path
                      d="M7 1v12M1 7h12"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </button>
            </dt>
            <dd
              id={panelId}
              className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div
                className={`overflow-hidden transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              >
                <p className="pr-10 pb-6 text-[19px] leading-8 text-ink/70">
                  {item.answer}{" "}
                  {item.link ? (
                    <a
                      href={item.link.href}
                      className="font-medium text-blue-600 underline decoration-blue-600/40 underline-offset-4 hover:decoration-blue-600"
                    >
                      {item.link.label}
                    </a>
                  ) : null}
                </p>
              </div>
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
