import { Clock, FolderCheck, ShieldAlert, Sparkles } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const advantages = [
  {
    icon: Clock,
    title: "减少重复劳动",
    description:
      "解析、提取、大纲、初稿由 AI 先完成一版，团队把时间留给判断和优化。",
  },
  {
    icon: FolderCheck,
    title: "提高资料整理效率",
    description:
      "把企业常用资料集中沉淀，下次投标直接检索调用，不再从零翻找。",
  },
  {
    icon: Sparkles,
    title: "辅助提升标书质量",
    description:
      "按招标要求组织内容，减少漏项与答非所问，让响应更完整、更规范。",
  },
  {
    icon: ShieldAlert,
    title: "辅助识别潜在风险",
    description:
      "提交前用六大维度过一遍，帮助发现格式、报价、废标等方面的风险点。",
  },
];

export function AdvantagesSection() {
  return (
    <section
      id="advantages"
      className="border-b border-line/70 bg-surface-muted py-16 lg:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow="产品优势"
          title="不只是 AI 写作，更是企业投标效率工具"
          description="信鸽投标关注的不只是「生成一段文字」，而是整个投标文件从无到有的过程。"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {advantages.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <article className="flex h-full gap-4 rounded-card border border-line bg-white p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-card-hover">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-light text-brand-dark">
                  <item.icon className="size-5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-[17px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-6 text-ink-body">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
