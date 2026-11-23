import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "mb-3 inline-flex items-center gap-2 rounded-full border border-brand/15 bg-brand-light px-3 py-1 text-xs font-medium tracking-wide text-brand-dark",
          )}
        >
          <span className="size-1.5 rounded-full bg-brand" aria-hidden />
          {eyebrow}
        </div>
      ) : null}
      <h2
        className={cn(
          "text-balance text-[26px] font-semibold leading-[1.3] tracking-[-0.01em] text-ink sm:text-[32px] lg:text-[36px]",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-balance text-[15px] leading-7 text-ink-body sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
