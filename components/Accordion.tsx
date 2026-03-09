"use client";

import { useId, useState } from "react";

export type AccordionItem = {
  title: string;
  content: string;
};

export function Accordion({
  items,
}: {
  items: AccordionItem[];
}) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-surface">
      {items.map((it, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const buttonId = `${baseId}-button-${idx}`;
        return (
          <div key={it.title} className="px-6 py-5 md:px-8 md:py-6">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex w-full items-start justify-between gap-6 text-left"
            >
              <span className="text-sm font-semibold tracking-tight md:text-base">
                {it.title}
              </span>
              <span
                aria-hidden
                className="mt-0.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-line text-foreground/70 transition-colors"
              >
                {isOpen ? "–" : "+"}
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={[
                "grid overflow-hidden text-sm leading-7 text-muted transition-[grid-template-rows,opacity] duration-300",
                isOpen ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              ].join(" ")}
            >
              <div className="min-h-0">
                <p>{it.content}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

