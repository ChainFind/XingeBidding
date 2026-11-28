import { MessageCircle, ShieldQuestion } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { FAQAccordion } from "@/components/FAQAccordion";
import { SectionHeading } from "@/components/SectionHeading";
import { faqItems } from "@/config/faq";
import { contactConfig } from "@/config/contact";
import { useApp } from "@/context/AppContext";

export function FAQSection() {
  const { openContact } = useApp();

  return (
    <section id="faq" className="border-b border-line/70 bg-white py-16 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="常见问题"
              title="购买前，你可能想先了解这些"
              description="关于产品能力、客户端下载安装、授权开通与数据使用的常见疑问，这里先给出说明。"
            />

            <div className="mt-8 rounded-card border border-line bg-surface-muted p-5">
              <span className="grid size-10 place-items-center rounded-xl bg-white text-brand shadow-[0_1px_2px_rgba(17,24,39,0.05)]">
                <ShieldQuestion className="size-5" strokeWidth={1.9} />
              </span>
              <h3 className="mt-4 text-[15px] font-semibold text-ink">
                还有别的问题？
              </h3>
              <p className="mt-1.5 text-[13px] leading-6 text-ink-body">
                直接加微信沟通，我们会结合你的投标场景说明产品能力和套餐差异。
              </p>
              <p className="mt-2 text-xs text-ink-muted">
                {contactConfig.customerServiceText}　·　{contactConfig.serviceTime}
              </p>
              <Button
                size="md"
                className="mt-4 w-full"
                onClick={() => openContact({ mode: "consult" })}
              >
                <MessageCircle className="size-4" strokeWidth={2} />
                微信咨询
              </Button>
            </div>
          </div>

          <div>
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </Container>
    </section>
  );
}
