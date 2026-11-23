import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/Container";
import { footerNavGroups } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { contactConfig, displayOrPlaceholder } from "@/config/contact";
import { useApp } from "@/context/AppContext";
import { useCurrentYear } from "@/hooks/useUi";

export function Footer() {
  const year = useCurrentYear();
  const { openContact } = useApp();

  return (
    <footer id="contact" className="scroll-mt-24 border-t border-line bg-surface-muted">
      <Container className="py-14 pb-24 md:pb-14 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src={siteConfig.logo}
                alt={`${siteConfig.brandName} Logo`}
                className="size-9"
                width={36}
                height={36}
              />
              <div className="leading-none">
                <p className="text-[17px] font-semibold text-ink">
                  {siteConfig.brandName}
                </p>
                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted">
                  {siteConfig.englishName}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-6 text-ink-body">
              {siteConfig.brandDescription}
            </p>
            <p className="mt-4 text-sm font-medium text-ink">
              {siteConfig.slogan}
            </p>
          </div>

          {footerNavGroups.map((group) => (
            <div key={group.title}>
              <h3 className="text-sm font-semibold text-ink">{group.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="text-sm text-ink-body transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-semibold text-ink">联系我们</h3>
            <ul className="mt-4 space-y-3 text-sm text-ink-body">
              <li className="flex items-center gap-2">
                <MessageCircle className="size-4 shrink-0 text-ink-muted" strokeWidth={2} />
                微信：{displayOrPlaceholder(contactConfig.wechatId)}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-ink-muted" strokeWidth={2} />
                电话：{displayOrPlaceholder(contactConfig.phone)}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-ink-muted" strokeWidth={2} />
                邮箱：{displayOrPlaceholder(contactConfig.email)}
              </li>
            </ul>
            <button
              type="button"
              onClick={() => openContact({ mode: "consult" })}
              className="mt-4 inline-flex items-center gap-1 rounded-lg text-sm font-medium text-brand-dark transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              咨询客服
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </button>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.copyrightOwner}　保留所有权利
          </p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>让 AI 帮你写标书，让每一次投标更高效。</span>
            {siteConfig.icp ? (
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-ink-body"
              >
                {siteConfig.icp}
              </a>
            ) : null}
          </p>
        </div>
      </Container>
    </footer>
  );
}
