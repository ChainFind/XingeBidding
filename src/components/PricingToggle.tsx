import type { BillingCycle } from "@/config/pricing";
import { cn } from "@/lib/cn";

type PricingToggleProps = {
  value: BillingCycle;
  onChange: (value: BillingCycle) => void;
  className?: string;
};

const options: { value: BillingCycle; label: string; hint?: string }[] = [
  { value: "monthly", label: "月付" },
  { value: "yearly", label: "年付", hint: "更省" },
];

export function PricingToggle({ value, onChange, className }: PricingToggleProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-line bg-white p-1",
        className,
      )}
      role="group"
      aria-label="计费周期切换"
    >
      {options.map((option) => {
        const active = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            aria-pressed={active}
            className={cn(
              "relative inline-flex h-9 items-center gap-1.5 rounded-full px-5 text-sm font-medium transition-all duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
              active
                ? "bg-brand text-white shadow-[0_6px_16px_-8px_rgba(0,145,106,0.9)]"
                : "text-ink-body hover:text-ink",
            )}
          >
            {option.label}
            {option.hint ? (
              <span
                className={cn(
                  "rounded-full px-1.5 py-0.5 text-[10px] font-semibold",
                  active ? "bg-white/20 text-white" : "bg-brand-light text-brand-dark",
                )}
              >
                {option.hint}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
