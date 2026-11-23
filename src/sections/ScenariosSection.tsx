import {
  Building2,
  BriefcaseBusiness,
  Code2,
  Landmark,
  ServerCog,
  Warehouse,
} from "lucide-react";
import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const scenarios = [
  {
    icon: Building2,
    title: "工程建设",
    description: "施工、市政、装饰等工程项目投标，技术方案与资质要求集中。",
  },
  {
    icon: Landmark,
    title: "政府采购",
    description: "公共资源交易平台项目，格式与响应要求严格，检查项多。",
  },
  {
    icon: Code2,
    title: "软件信息技术",
    description: "系统集成、平台开发类项目，技术方案篇幅长、复用度高。",
  },
  {
    icon: Warehouse,
    title: "物业服务",
    description: "物业、保洁、安保等服务类项目，商务材料重复使用频繁。",
  },
  {
    icon: ServerCog,
    title: "运维服务",
    description: "IT 运维、设备维保项目，服务方案与响应承诺要求细化。",
  },
  {
    icon: BriefcaseBusiness,
    title: "咨询服务",
    description: "咨询、设计、评估类项目，方案质量直接影响评分结果。",
  },
];

export function ScenariosSection() {
  return (
    <section id="scenarios" className="border-b border-line/70 bg-white py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="应用场景"
          title="适用于经常参与投标的企业与团队"
          description="无论你属于哪个行业，只要需要反复编制投标文件，都可以用信鸽投标减少重复工作。"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {scenarios.map((item, index) => (
            <Reveal key={item.title} delay={index * 60}>
              <article className="flex h-full items-start gap-3.5 rounded-card border border-line bg-surface-muted/60 p-5 transition-[transform,border-color,background-color] duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white hover:shadow-card">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-white text-brand">
                  <item.icon className="size-4.5" strokeWidth={1.9} />
                </span>
                <div>
                  <h3 className="text-[15px] font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[12.5px] leading-6 text-ink-body">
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
