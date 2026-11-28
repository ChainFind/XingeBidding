import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import {
  formatPrice,
  getPlanPrice,
  getSavingText,
  type BillingCycle,
  type PricingPlan,
} from "@/config/pricing";
import { cn } from "@/lib/cn";

type PricingCardProps = {
  plan: PricingPlan;
  cycle: BillingCycle;
  onSelect: (plan: PricingPlan) => void;
};

export function PricingCard({ plan, cycle, onSelect }: PricingCardProps) {
  const price = getPlanPrice(plan, cycle);
  const saving = getSavingText(plan);
  const isRecommended = plan.recommended;

  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-card border bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-card-hover",
        isRecommended
          ? "border-brand/40 shadow-card-hover ring-1 ring-brand/15 lg:-mt-2 lg:mb-2"
          : "border-line shadow-card",
      )}
    >
      {isRecommended && plan.badge ? (
        <span className="absolute -top-3 left-6 inline-flex items-center gap-1 rounded-full border border-accent/50 bg-accent-light px-3 py-1 text-xs font-semibold text-accent-dark shadow-[0_8px_18px_-10px_rgba(199,154,60,0.9)]">
          <Sparkles className="size-3" strokeWidth={2.4} />
          {plan.badge}
        </span>
      ) : null}

      <div>
        <h3 className="text-lg font-semibold text-ink">{plan.name}</h3>
        <p className="mt-1.5 min-h-[40px] text-[13px] leading-5 text-ink-body">
          {plan.tagline}
        </p>
      </div>

      <div className="mt-4 flex items-end gap-1.5">
        <span className="text-[22px] font-semibold leading-none text-ink">¥</span>
        <span className="text-[40px] font-semibold leading-none tracking-tight text-ink">
          {formatPrice(price)}
        </span>
        <span className="pb-1 text-sm text-ink-body">
          /{cycle === "monthly" ? "月" : "年"}
        </span>
      </div>
      <p className="mt-2 h-5 text-xs text-ink-muted">
        {cycle === "monthly"
          ? `年付 ¥${formatPrice(plan.yearlyPrice)} / 年`
          : saving ?? " "}
      </p>

      <Button
        variant={isRecommended ? "primary" : "secondary"}
        size="md"
        className="mt-5 w-full"
        onClick={() => onSelect(plan)}
      >
        {plan.ctaLabel}
      </Button>

      <div className="mt-6 border-t border-line pt-5">
        <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
          套餐权益
        </p>
        <ul className="mt-3 space-y-2.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-[13.5px] leading-6 text-ink-body">
              <Check
                className={cn(
                  "mt-1 size-4 shrink-0",
                  isRecommended ? "text-brand" : "text-success",
                )}
                strokeWidth={2.4}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        {plan.note ? (
          <p className="mt-4 rounded-lg bg-surface-muted px-3 py-2 text-[11.5px] leading-5 text-ink-muted">
            {plan.note}
          </p>
        ) : null}
      </div>
    </div>
  );
}
