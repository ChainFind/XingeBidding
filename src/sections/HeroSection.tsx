import { Check, Download, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { Container } from "@/components/Container";
import { ProductScreenshot } from "@/components/ScreenshotViewer";
import { siteConfig } from "@/config/site";
import { screenshotAssets } from "@/config/assets";
import { useApp } from "@/context/AppContext";
import { trackEvent } from "@/lib/analytics";

const sellingPoints = [
  "招标文件智能解析",
  "AI 自动生成标书",
  "企业知识库管理",
  "六大维度智能审查",
];

export function HeroSection() {
  const { openDownload } = useApp();

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-line/70 pb-16 pt-24 sm:pt-28 lg:pb-24 lg:pt-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-brand-light/70 via-white to-white"
      />
      <div
        aria-hidden
        className="grid-bg pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] opacity-60 mask-fade-b"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 -z-10 hidden size-[420px] rounded-full bg-brand/5 blur-3xl lg:block"
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-12">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white/80 px-3 py-1.5 text-xs font-medium text-brand-dark shadow-[0_1px_2px_rgba(17,24,39,0.04)]">
              <Sparkles className="size-3.5" strokeWidth={2.2} />
              AI 驱动的新一代智能投标工具
            </span>

            <h1 className="mt-5 text-balance text-[32px] font-semibold leading-[1.16] tracking-[-0.02em] text-ink sm:text-[40px] lg:text-[52px]">
              让 <span className="text-brand">AI</span> 帮你写标书，
              <br />
              让每一次投标更高效。
            </h1>

            <p className="mt-5 max-w-xl text-[15px] leading-7 text-ink-body sm:text-base sm:leading-8">
              从招标文件智能解析、标书大纲生成、AI
              智能编写，到投标文件多维度审查，信鸽投标帮助企业简化标书编制流程，提高投标工作效率。
            </p>

            <ul className="mt-7 grid max-w-lg grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {sellingPoints.map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span className="grid size-5 shrink-0 place-items-center rounded-full bg-brand-light">
                    <Check className="size-3 text-brand-dark" strokeWidth={3} />
                  </span>
                  <span className="text-sm text-ink-body">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => openDownload("hero_download_click")}
              >
                下载客户端
                <Download className="size-4" strokeWidth={2.2} />
              </Button>
              <Button
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
                onClick={() => {
                  trackEvent("hero_feature_click");
                  document
                    .getElementById("ai-writing")
                    ?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                了解产品
              </Button>
            </div>

            <p className="mt-4 text-xs leading-6 text-ink-muted">
              客户端安装使用，下载后添加微信客服开通授权。适用于中小企业、投标专员及企业商务团队。
            </p>
          </div>

          <div className="relative animate-fade-up [animation-delay:120ms] lg:pb-12">
            <ProductScreenshot
              asset={screenshotAssets.aiWriting}
              priority
              className="relative z-10 lg:translate-x-3"
            />
            <ProductScreenshot
              asset={screenshotAssets.bidReview}
              className="relative z-20 mt-4 w-[82%] sm:w-[70%] lg:absolute lg:-bottom-6 lg:-left-4 lg:mt-0 lg:w-[60%] lg:shadow-float"
              imageClassName="lg:shadow-float"
            />
          </div>
        </div>

        <p className="mt-12 text-center text-xs text-ink-muted lg:mt-16">
          {siteConfig.brandName} · {siteConfig.slogan}
        </p>
      </Container>
    </section>
  );
}
