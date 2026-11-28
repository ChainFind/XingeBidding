import { useState } from "react";
import { CheckCircle2, MonitorCheck, ShieldCheck } from "lucide-react";
import { Container } from "@/components/Container";
import { ProductScreenshot } from "@/components/ScreenshotViewer";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { screenshotAssets } from "@/config/assets";
import { cn } from "@/lib/cn";

const tabs = [
  {
    id: "writing",
    label: "AI 标书写作",
    asset: screenshotAssets.aiWriting,
    description: "招标解析 → 信息提取 → 大纲生成 → 标书智写",
  },
  {
    id: "review",
    label: "AI 标书审查",
    asset: screenshotAssets.bidReview,
    description: "六大维度检查，辅助定位潜在问题与遗漏项",
  },
] as const;

const trustPoints = [
  { icon: MonitorCheck, text: "真实产品界面截图，非效果示意图" },
  { icon: ShieldCheck, text: "审查结论辅助参考，人工最终确认" },
  { icon: CheckCircle2, text: "客户端本地安装使用，非网页版" },
];

export function ProductShowcaseSection() {
  const [activeId, setActiveId] = useState<(typeof tabs)[number]["id"]>("writing");
  const active = tabs.find((tab) => tab.id === activeId) ?? tabs[0];

  return (
    <section id="product-screens" className="border-b border-line/70 bg-surface-muted py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="真实产品界面"
          title="看到的就是你将会用到的界面"
          description="下方为信鸽投标系统真实界面截图，点击可查看大图，了解每个环节的具体操作方式。"
        />

        <div className="mt-9 flex justify-center">
          <div
            className="inline-flex rounded-full border border-line bg-white p-1"
            role="tablist"
            aria-label="产品界面切换"
          >
            {tabs.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`screenshot-panel-${tab.id}`}
                  onClick={() => setActiveId(tab.id)}
                  className={cn(
                    "rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                    isActive
                      ? "bg-brand text-white shadow-[0_6px_16px_-8px_rgba(37,99,235,0.9)]"
                      : "text-ink-body hover:text-ink",
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <Reveal className="mx-auto mt-8 w-full lg:w-[88%]">
          <div
            id={`screenshot-panel-${active.id}`}
            role="tabpanel"
            aria-label={active.label}
          >
            <ProductScreenshot
              asset={active.asset}
              caption={`${active.label} · ${active.description}`}
            />
          </div>
        </Reveal>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
          {trustPoints.map((point) => (
            <li key={point.text} className="flex items-center gap-2 text-xs text-ink-body">
              <point.icon className="size-4 text-brand" strokeWidth={2} />
              {point.text}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
