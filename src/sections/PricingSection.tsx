import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { PricingCard } from "@/components/PricingCard";
import { PricingToggle } from "@/components/PricingToggle";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import {
  pricingPlans,
  type BillingCycle,
  type PricingPlan,
} from "@/config/pricing";
import { useApp } from "@/context/AppContext";
import { useTrackView } from "@/hooks/useTrackView";
import { trackEvent } from "@/lib/analytics";

export function PricingSection() {
  const { openContact } = useApp();
  const [cycle, setCycle] = useState<BillingCycle>("monthly");
  const trackRef = useTrackView<HTMLElement>("pricing_view");

  const handleSelect = (plan: PricingPlan) => {
    trackEvent("pricing_purchase_click", {
      plan: plan.id,
      cycle,
      price: cycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice,
    });

    openContact({
      mode: plan.ctaAction === "sales" ? "sales" : "purchase",
      plan,
      cycle,
    });
  };

  const handleCycleChange = (next: BillingCycle) => {
    setCycle(next);
    trackEvent("pricing_cycle_change", { cycle: next });
  };

  return (
    <section
      id="pricing"
      ref={trackRef}
      className="border-b border-line/70 bg-surface-muted py-16 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="价格方案"
          title="选择适合你的套餐，从一次真实的投标开始"
          description="三档套餐覆盖个人、中小企业与企业客户。客户端下载安装后，由客服人工开通授权，可先确认权益后再购买。"
        />

        <div className="mt-8 flex flex-col items-center gap-3">
          <PricingToggle value={cycle} onChange={handleCycleChange} />
          <p className="text-xs text-ink-muted">
            {cycle === "monthly"
              ? "按月付费，适合阶段性投标安排"
              : "按年付费，整体费用低于按月支付"}
            ，价格以客服最终确认为准。
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-5 lg:grid-cols-3 lg:gap-6">
          {pricingPlans.map((plan, index) => (
            <Reveal key={plan.id} delay={index * 80} className="h-full">
              <PricingCard plan={plan} cycle={cycle} onSelect={handleSelect} />
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-card border border-line bg-white px-5 py-4 sm:flex-row sm:px-6">
          <p className="text-xs leading-6 text-ink-body">
            需要不确定选哪个套餐？可以让客服根据你的投标频次和资料情况给建议。
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="w-full shrink-0 sm:w-auto"
            onClick={() => openContact({ mode: "consult" })}
          >
            <MessageCircle className="size-4" strokeWidth={2} />
            咨询价格
          </Button>
        </div>
      </Container>
    </section>
  );
}
