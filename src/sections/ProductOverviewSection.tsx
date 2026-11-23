import { FolderKanban, PenLine, ShieldCheck } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const capabilities = [
  {
    icon: PenLine,
    title: "AI 智能写作",
    description:
      "招标文件解析、关键信息提取、大纲生成、标书智写，覆盖标书编制的主要环节。",
    points: ["招标文件解析", "关键信息提取", "大纲生成", "标书智写"],
  },
  {
    icon: ShieldCheck,
    title: "AI 智能审查",
    description:
      "围绕资质、报价、技术、格式、商务、废标六个维度，对投标文件做辅助检查。",
    points: ["资质文件", "报价合规", "技术方案", "格式规范", "商务条款", "废标条款"],
  },
  {
    icon: FolderKanban,
    title: "企业资料管理",
    description:
      "知识库、商务素材及企业资料集中管理，支持企业信息沉淀与重复使用。",
    points: ["我的文档", "商务素材", "知识库", "图片库"],
  },
];

export function ProductOverviewSection() {
  return (
    <section id="overview" className="border-b border-line/70 bg-white py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="产品能力"
          title="一套工具，覆盖投标文件的核心工作"
          description="围绕「写得快、查得全、资料好复用」三件事，信鸽投标把 AI 能力放进真实的投标工作流里。"
        />

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {capabilities.map((item, index) => (
            <Reveal key={item.title} delay={index * 90}>
              <article className="group flex h-full flex-col rounded-card border border-line bg-white p-6 shadow-card transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:shadow-card-hover">
                <span className="grid size-11 place-items-center rounded-xl bg-brand-light text-brand-dark transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                  <item.icon className="size-5" strokeWidth={2} />
                </span>
                <h3 className="mt-5 text-[19px] font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-7 text-ink-body">
                  {item.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2 border-t border-line pt-5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="rounded-full bg-surface-muted px-2.5 py-1 text-[11.5px] text-ink-body"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
