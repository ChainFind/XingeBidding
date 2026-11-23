import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import type { FaqItem } from "@/config/faq";
import { cn } from "@/lib/cn";

type FAQAccordionProps = {
  items: FaqItem[];
  className?: string;
};

export function FAQAccordion({ items, className }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div
      className={cn(
        "divide-y divide-line overflow-hidden rounded-card border border-line bg-white shadow-card",
        className,
      )}
    >
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <div key={item.question}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={`faq-panel-${index}`}
                id={`faq-trigger-${index}`}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-muted/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/40 sm:px-6 sm:py-5"
              >
                <span className="text-[15px] font-medium leading-6 text-ink">
                  {item.question}
                </span>
                <span
                  className={cn(
                    "grid size-7 shrink-0 place-items-center rounded-full border transition-colors",
                    open
                      ? "border-brand/30 bg-brand-light text-brand-dark"
                      : "border-line text-ink-muted",
                  )}
                >
                  {open ? (
                    <Minus className="size-3.5" strokeWidth={2.4} />
                  ) : (
                    <Plus className="size-3.5" strokeWidth={2.4} />
                  )}
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${index}`}
              role="region"
              aria-labelledby={`faq-trigger-${index}`}
              className={cn(
                "grid transition-all duration-300 ease-out motion-reduce:transition-none",
                open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 pr-12 text-sm leading-7 text-ink-body sm:px-6 sm:pb-6 sm:pr-16">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
