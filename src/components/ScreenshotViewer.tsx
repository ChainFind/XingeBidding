import { useState } from "react";
import { Maximize2 } from "lucide-react";
import { Modal } from "@/components/Modal";
import type { ScreenshotAsset } from "@/config/assets";
import { cn } from "@/lib/cn";

type ScreenshotProps = {
  asset: ScreenshotAsset;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  caption?: string;
};

/** 真实产品截图容器：等比展示 + 点击查看大图，不做界面伪造 */
export function ProductScreenshot({
  asset,
  className,
  imageClassName,
  priority = false,
  caption,
}: ScreenshotProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <figure className={cn("group", className)}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`查看大图：${asset.title}`}
          className="relative block w-full overflow-hidden rounded-card border border-line bg-white shadow-card transition-shadow duration-300 hover:shadow-card-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 focus-visible:ring-offset-2"
        >
          <picture>
            <source srcSet={asset.webpSrc} type="image/webp" />
            <img
              src={asset.src}
              alt={asset.alt}
              width={asset.width}
              height={asset.height}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              {...(priority ? { fetchpriority: "high" } : null)}
              className={cn(
                "h-auto w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.012]",
                imageClassName,
              )}
            />
          </picture>
          <span className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
            <Maximize2 className="size-3" strokeWidth={2.4} />
            查看大图
          </span>
        </button>
        {caption ? (
          <figcaption className="mt-3 text-center text-xs text-ink-muted">
            {caption}
          </figcaption>
        ) : null}
      </figure>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        showCloseButton
        ariaLabel={`${asset.title} 大图预览`}
        className="sm:max-w-6xl bg-surface-muted"
      >
        <div className="p-3 sm:p-4">
          <p className="mb-2 px-1 pr-14 text-xs font-medium text-ink-muted">
            {asset.title}
          </p>
          <img
            src={asset.src}
            alt={asset.alt}
            decoding="async"
            className="max-h-[80vh] w-full rounded-lg object-contain"
          />
        </div>
      </Modal>
    </>
  );
}
