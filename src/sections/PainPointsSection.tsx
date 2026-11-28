import { ClipboardCheck, FileSearch, FolderSearch, PenTool } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const painPoints = [
  {
    icon: FileSearch,
    title: "招标文件篇幅长",
    description:
      "招标文件动辄上百页，资质要求、评分办法、废标条款分散在不同章节，人工提取耗时且容易漏项。",
  },
  {
    icon: PenTool,
    title: "方案编写工作量大",
    description:
      "商务标与技术方案需要大量文字组织，重复性内容多，真正需要思考的时间被挤占。",
  },
  {
    icon: FolderSearch,
    title: "企业资料查找不便",
    description:
      "资质证书、业绩案例、人员信息散落在各个文件夹，每次投标都要重新翻找、重新整理。",
  },
  {
    icon: ClipboardCheck,
    title: "人工核查容易遗漏",
    description:
      "投标文件检查项多且细，格式、报价、废标风险交叉核对，人工审查压力大、责任重。",
  },
];

export function PainPointsSection() {
  return (
    <section
      id="pain-points"
      className="border-b border-line/70 bg-surface-muted py-16 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="投标痛点"
          title="标书编制，别再被繁琐的重复工作拖慢"
          description="投标的时间成本，往往不花在判断上，而是花在翻文件、找资料、改格式和反复检查上。"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className="relative h-full rounded-card border border-line bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <span className="absolute right-5 top-5 text-xs font-semibold text-ink-muted/60">
                  0{index + 1}
                </span>
                <span className="grid size-10 place-items-center rounded-xl border border-line bg-surface-muted text-ink-body">
                  <item.icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-4 text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-6 text-ink-body">
                  {item.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
