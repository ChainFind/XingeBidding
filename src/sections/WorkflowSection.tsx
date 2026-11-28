import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";

const steps = [
  {
    step: "01",
    title: "上传招标文件",
    description: "上传项目招标文件，确认解析对象。",
  },
  {
    step: "02",
    title: "AI 智能解析",
    description: "梳理文件结构，提取关键信息与响应要求。",
  },
  {
    step: "03",
    title: "生成投标大纲",
    description: "按招标要求生成可编辑的标书大纲。",
  },
  {
    step: "04",
    title: "AI 智能编写",
    description: "按大纲逐节生成内容，结合企业资料完善。",
  },
  {
    step: "05",
    title: "导出与审查",
    description: "导出文档，并使用 AI 审查做提交前检查。",
  },
];

export function WorkflowSection() {
  return (
    <section id="workflow" className="border-b border-line/70 bg-white py-16 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="产品工作流程"
          title="五个步骤，完成 AI 辅助标书编制"
          description="不需要改变团队原有的投标流程，只是在关键环节多一个 AI 助手。"
        />

        <div className="relative mt-12">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-[22px] hidden h-px bg-gradient-to-r from-line via-brand/30 to-line lg:block"
          />
          <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {steps.map((item, index) => (
              <Reveal key={item.step} as="li" delay={index * 70} className="relative">
                <div className="flex items-center gap-3 lg:block">
                  <span className="relative z-10 grid size-11 place-items-center rounded-full border border-brand/20 bg-white text-sm font-semibold text-brand-dark shadow-[0_4px_14px_-6px_rgba(0,145,106,0.6)]">
                    {item.step}
                  </span>
                  <h3 className="mt-0 text-base font-semibold text-ink lg:mt-4">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 pl-14 text-[13px] leading-6 text-ink-body lg:pl-0">
                  {item.description}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
