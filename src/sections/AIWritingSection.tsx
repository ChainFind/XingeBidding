import { ArrowRight, Download, FileSearch2, ListFilter, ListTree, PenLine } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { ProductScreenshot } from "@/components/ScreenshotViewer";
import { SectionHeading } from "@/components/SectionHeading";
import { screenshotAssets } from "@/config/assets";
import { useApp } from "@/context/AppContext";
import { useTrackView } from "@/hooks/useTrackView";

const features = [
  {
    icon: FileSearch2,
    title: "招标文件解析",
    description: "上传招标文件，系统自动梳理文件结构，快速定位关键章节。",
  },
  {
    icon: ListFilter,
    title: "关键信息抽取",
    description: "提取项目名称、预算、工期、资质要求、评分办法等关键要素。",
  },
  {
    icon: ListTree,
    title: "标书大纲生成",
    description: "结合招标要求生成投标文件目录大纲，便于按点响应。",
  },
  {
    icon: PenLine,
    title: "AI 标书智写",
    description: "按大纲逐节生成内容初稿，再结合企业资料人工确认调整。",
  },
];

const stages = [
  { step: "01", title: "上传招标文件", description: "支持上传项目招标文件" },
  { step: "02", title: "AI 智能解析", description: "识别结构与关键要求" },
  { step: "03", title: "生成投标大纲", description: "输出可编辑的标书目录" },
  { step: "04", title: "AI 智能编写", description: "逐节生成内容初稿" },
];

export function AIWritingSection() {
  const { openDownload } = useApp();
  const trackRef = useTrackView<HTMLElement>("writing_section_view");

  return (
    <section
      id="ai-writing"
      ref={trackRef}
      className="border-b border-line/70 bg-white py-16 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="核心能力 01 · AI 智能标书写作"
          title="从招标文件到完整标书，让 AI 帮你完成繁琐工作"
          description="上传招标文件，按照系统提供的工作流程，辅助完成招标信息解析、关键内容提取、标书大纲生成及标书编写。"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 70}>
              <article className="flex h-full items-start gap-3 rounded-xl border border-line bg-surface-muted/60 p-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-brand shadow-[0_1px_2px_rgba(17,24,39,0.05)]">
                  <feature.icon className="size-4.5" strokeWidth={2} />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-[12.5px] leading-5 text-ink-body">
                    {feature.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-10 w-full lg:w-[85%]">
          <ProductScreenshot
            asset={screenshotAssets.aiWriting}
            caption="真实产品界面 · AI 标书写作"
          />
        </Reveal>

        <div className="mt-10 rounded-card border border-line bg-surface-muted p-5 sm:p-7">
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-ink-muted">
            四阶段工作流程
          </p>
          <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
            {stages.map((stage, index) => (
              <li key={stage.step} className="relative">
                <div className="flex items-center gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-brand text-xs font-semibold text-white">
                    {stage.step}
                  </span>
                  <h3 className="text-sm font-semibold text-ink">
                    {stage.title}
                  </h3>
                  {index < stages.length - 1 ? (
                    <ArrowRight
                      className="ml-auto hidden size-4 text-ink-muted/60 lg:block"
                      strokeWidth={2}
                    />
                  ) : null}
                </div>
                <p className="mt-2 pl-11 text-xs leading-5 text-ink-body">
                  {stage.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex justify-center">
          <Button size="md" onClick={() => openDownload("writing_download_click")}>
            下载客户端，开始写标书
            <Download className="size-4" strokeWidth={2.2} />
          </Button>
        </div>
      </Container>
    </section>
  );
}
