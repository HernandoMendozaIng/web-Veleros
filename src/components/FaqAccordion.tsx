"use client";

import { useState } from "react";
import clsx from "clsx";
import type { Faq } from "@/lib/faq-data";

export function FaqAccordion({ faqs }: { faqs: Faq[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-ink/10 rounded-3xl bg-cream ring-1 ring-ink/5">
      {faqs.map((faq, index) => {
        const open = openIndex === index;
        return (
          <div key={faq.question}>
            <button
              onClick={() => setOpenIndex(open ? null : index)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
            >
              <span className="font-display text-base text-ink sm:text-lg">
                {faq.question}
              </span>
              <span
                className={clsx(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-transform",
                  open && "rotate-45 border-teal text-teal"
                )}
                aria-hidden
              >
                +
              </span>
            </button>
            <div
              className={clsx(
                "grid transition-all duration-300 ease-out",
                open ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden px-6">
                <p className="text-sm leading-relaxed text-ink-soft">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
