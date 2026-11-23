import {
  BadgeCheck,
  Calculator,
  FileCheck2,
  FileWarning,
  LayoutTemplate,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ProductScreenshot } from "@/components/ScreenshotViewer";
import { screenshotAssets } from "@/config/assets";
import { useTrackView } from "@/hooks/useTrackView";

const dimensions = [
  {
    icon: BadgeCheck,
    title: "资质文件检查",
    description: "检查资质资料完整性和有效性",
  },
  {
    icon: Calculator,
    title: "报价合规检查",
    description: "检查报价合理性、一致性与规范性",
  },
  {
    icon: Wrench,
    title: "技术方案检查",
    description: "检查技术响应和方案可行性",
  },
  {
    icon: LayoutTemplate,
    title: "格式规范检查",
    description: "检查文档格式和排版",
  },
  {
    icon: FileCheck2,
    title: "商务条款检查",
    description: "检查商务条件及付款条款",
  },
  {
    icon: FileWarning,
    title: "废标条款检查",
    description: "识别可能影响投标有效性的风险条款",
  },
];

export function AIReviewSection() {
  const trackRef = useTrackView<HTMLElement>("review_section_view");

  return (
    <section
      id="ai-review"
      ref={trackRef}
      className="border-b border-line/70 bg-surface-muted py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              eyebrow="核心能力 02 · AI 智能标书审查"
              title="提交之前，多一道 AI 智能审查"
              description="上传招标文件及投标文件，针对六大维度开展智能辅助检查，帮助用户识别投标文件中的潜在问题。"
            />

            <div className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {dimensions.map((dimension, index) => (
                <Reveal key={dimension.title} delay={index * 60}>
                  <div className="flex items-start gap-2.5">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line bg-white text-brand">
                      <dimension.icon className="size-4" strokeWidth={2} />
                    </span>
                    <div>
                      <h3 className="text-[13.5px] font-semibold text-ink">
                        {dimension.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-5 text-ink-body">
                        {dimension.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <p className="mt-7 rounded-xl border border-line bg-white/70 p-4 text-xs leading-6 text-ink-muted">
              AI 审查结果用于辅助定位问题，最终投标文件仍需由投标负责人核对确认，不替代人工复核与评审专家判断。
            </p>
          </div>

          <Reveal delay={80}>
            <ProductScreenshot
              asset={screenshotAssets.bidReview}
              caption="真实产品界面 · AI 标书审查"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
