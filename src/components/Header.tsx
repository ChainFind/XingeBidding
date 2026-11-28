import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { Container } from "@/components/Container";
import { Button } from "@/components/Button";
import { navItems } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { useActiveSection, useScrolled } from "@/hooks/useUi";
import { useApp } from "@/context/AppContext";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export function Header() {
  const { openDownload, openContact } = useApp();
  const scrolled = useScrolled(8);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(navItems.map((item) => item.id));

  useEffect(() => {
    if (!mobileOpen) return;
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300",
        scrolled || mobileOpen
          ? "border-b border-line bg-white/90 shadow-[0_1px_2px_rgba(17,24,39,0.04)] backdrop-blur-md supports-[backdrop-filter]:bg-white/80"
          : "border-b border-transparent bg-white/70 backdrop-blur-sm",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          aria-label={`${siteConfig.brandName} 首页`}
        >
          <img
            src={siteConfig.logo}
            alt={`${siteConfig.brandName} Logo`}
            className="size-8 lg:size-9"
            width={36}
            height={36}
          />
          <span className="flex flex-col leading-none">
            <span className="text-[17px] font-semibold tracking-tight text-ink">
              {siteConfig.brandName}
            </span>
            <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-ink-muted sm:block">
              {siteConfig.englishName}
            </span>
          </span>
        </a>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="主导航"
        >
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "rounded-lg px-3 py-2 text-[14px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
                  isActive
                    ? "bg-brand-light font-medium text-brand-dark"
                    : "text-ink-body hover:bg-surface-muted hover:text-ink",
                )}
                aria-current={isActive ? "true" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => {
              trackEvent("header_contact_click");
              openContact({ mode: "consult" });
            }}
            className="rounded-lg px-3 py-2 text-[14px] text-ink-body transition-colors hover:text-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
          >
            咨询客服
          </button>
          <Button
            size="sm"
            onClick={() => openDownload("header_download_click")}
            className="gap-1.5"
          >
            <Download className="size-4" strokeWidth={2} />
            下载客户端
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          className="grid size-10 place-items-center rounded-lg border border-line text-ink transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 lg:hidden"
        >
          {mobileOpen ? (
            <X className="size-5" strokeWidth={2} />
          ) : (
            <Menu className="size-5" strokeWidth={2} />
          )}
        </button>
      </Container>

      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-t border-line bg-white transition-[max-height,opacity] duration-300 lg:hidden",
          mobileOpen ? "max-h-[420px] opacity-100" : "max-h-0 border-t-0 opacity-0",
        )}
      >
        <Container className="py-3">
          <nav className="flex flex-col" aria-label="移动端导航">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-3 text-[15px] text-ink-body transition-colors hover:bg-surface-muted hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-3 flex flex-col gap-2 border-t border-line pt-3">
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => {
                setMobileOpen(false);
                openDownload("header_download_click");
              }}
            >
              <Download className="size-4" strokeWidth={2} />
              下载客户端
            </Button>
            <Button
              variant="secondary"
              size="md"
              className="w-full"
              onClick={() => {
                setMobileOpen(false);
                trackEvent("header_contact_click");
                openContact({ mode: "consult" });
              }}
            >
              咨询客服
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
