import { FileText, FolderOpen, Images, LibraryBig } from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const items = [
  {
    icon: FileText,
    title: "招标文件",
    description: "集中管理已下载与历史归档的招标文件，随时调用。",
  },
  {
    icon: FolderOpen,
    title: "素材库",
    description: "沉淀企业简介、业绩案例、资质证书等常用素材。",
  },
  {
    icon: LibraryBig,
    title: "知识库",
    description: "把企业专属表述、技术方案沉淀为可复用内容。",
  },
  {
    icon: Images,
    title: "图片库",
    description: "统一存放企业证照、项目现场与产品图片。",
  },
];

export function KnowledgeBaseSection() {
  return (
    <section
      id="knowledge-base"
      className="border-b border-line/70 bg-white py-16 lg:py-24"
    >
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
          <div>
            <SectionHeading
              align="left"
              eyebrow="企业资料管理"
              title="企业资料一次沉淀，投标资料高效复用"
              description="通过知识库、素材库及招标文件管理功能，帮助企业集中管理日常投标所需的资料，减少每次投标的重复整理。"
            />
            <p className="mt-6 rounded-xl border border-brand/15 bg-brand-light/60 p-4 text-sm leading-7 text-brand-dark">
              资料越完整，AI 生成的内容越贴近企业真实情况 —— 这也是企业知识库真正的价值。
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item, index) => (
              <Reveal key={item.title} delay={index * 80}>
                <article className="group h-full rounded-card border border-line bg-surface-muted/70 p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-card">
                  <span className="grid size-10 place-items-center rounded-xl bg-white text-brand shadow-[0_1px_2px_rgba(17,24,39,0.05)] transition-colors duration-300 group-hover:bg-brand group-hover:text-white">
                    <item.icon className="size-4.5" strokeWidth={1.9} />
                  </span>
                  <h3 className="mt-4 text-[15px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-6 text-ink-body">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
