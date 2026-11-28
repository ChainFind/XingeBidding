import { Download, MessageCircle } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { useApp } from "@/context/AppContext";

export function CTASection() {
  const { openDownload, openContact } = useApp();

  return (
    <section id="get-started" className="bg-white py-16 lg:py-20">
      <Container>
        <div className="relative overflow-hidden rounded-[24px] border border-brand/15 bg-gradient-to-br from-brand-light via-white to-brand-light/60 px-6 py-12 text-center sm:px-10 lg:px-16 lg:py-16">
          <div
            aria-hidden
            className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-brand/10 blur-2xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-20 -left-10 size-56 rounded-full bg-brand/5 blur-2xl"
          />

          <p className="relative text-xs font-medium uppercase tracking-[0.18em] text-brand-dark">
            开始使用信鸽投标
          </p>
          <h2 className="relative mx-auto mt-4 max-w-2xl text-balance text-[26px] font-semibold leading-[1.3] tracking-tight text-ink sm:text-[34px]">
            下一次投标，让 AI 先完成 80% 的准备工作
          </h2>
          <p className="relative mx-auto mt-4 max-w-2xl text-balance text-[15px] leading-7 text-ink-body">
            下载客户端安装到本地电脑，从招标文件解析、大纲生成到初稿编写，在客户端内完成完整投标工作流。
          </p>

          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openDownload("cta_download_click")}
            >
              下载客户端
              <Download className="size-4" strokeWidth={2.2} />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openContact({ mode: "consult" })}
            >
              <MessageCircle className="size-4" strokeWidth={2} />
              咨询客服
            </Button>
          </div>

          <ol className="relative mx-auto mt-8 grid max-w-2xl gap-3 text-left sm:grid-cols-3">
            {[
              { step: "01", title: "下载安装包", desc: "获取官网最新客户端" },
              { step: "02", title: "本地安装", desc: "按提示完成安装" },
              { step: "03", title: "开通授权", desc: "联系客服激活使用" },
            ].map((item) => (
              <li
                key={item.step}
                className="rounded-xl border border-line bg-white/80 px-4 py-3"
              >
                <p className="flex items-center gap-2 text-xs font-semibold text-ink">
                  <span className="text-brand-dark">{item.step}</span>
                  {item.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-ink-muted">{item.desc}</p>
              </li>
            ))}
          </ol>

          <p className="relative mt-4 text-xs text-ink-muted">
            客户端软件 · 人工开通授权 · 不提供在线支付与自助注册。
          </p>
        </div>
      </Container>
    </section>
  );
}
