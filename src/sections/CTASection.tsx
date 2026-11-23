import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { useApp } from "@/context/AppContext";

export function CTASection() {
  const { openTrial, openContact } = useApp();

  return (
    <section id="get-started" className="bg-white py-16 lg:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[24px] border border-brand/15 bg-gradient-to-br from-brand-light via-white to-brand-light/60 px-6 py-12 text-center sm:px-10 lg:px-16 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand/10 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-10 size-56 rounded-full bg-brand/5 blur-2xl"
          />

          <p className="relative text-xs font-medium uppercase tracking-[0.18em] text-brand-dark">
            开始使用信鸽投标
          </p>
          <h2 className="relative mx-auto mt-4 max-w-2xl text-balance text-[26px] font-semibold leading-[1.3] tracking-tight text-ink sm:text-[34px]">
            下一次投标，让 AI 先完成 80% 的准备工作
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-balance text-[15px] leading-7 text-ink-body">
            上传一份招标文件，从解析、大纲到初稿，先体验一遍完整流程，再决定是否购买套餐。
          </p>

          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openTrial("cta_trial_click")}
            >
              免费体验
              <ArrowRight className="size-4" strokeWidth={2.2} />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openContact({ mode: "consult" })}
            >
              <MessageCircle className="size-4" strokeWidth={2} />
              咨询客服
            </Button>
          </div>
          <p className="relative mt-4 text-xs text-ink-muted">
            V1.1 采用人工开通方式，不提供在线支付与自助注册。
          </p>
        </div>
      </Container>
    </section>
  );
}
