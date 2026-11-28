/**
 * 产品截图资源统一配置。
 * 真实截图放在 public/images/ 下，替换时同步修改 src 与 width/height（按图片实际像素）。
 * 展示使用 object-contain，比例不一致也不会变形。
 */
export type ScreenshotAsset = {
  /** PNG 原件（回退 & OG / 结构化数据引用） */
  src: string;
  /** WebP 压缩版（体积约为 PNG 的 10%，现代浏览器优先使用） */
  webpSrc: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

export const screenshotAssets = {
  aiWriting: {
    src: "/images/ai-writing.png",
    webpSrc: "/images/ai-writing.webp",
    alt: "信鸽投标 AI 标书写作产品界面截图",
    title: "AI 标书写作 · 产品界面",
    width: 3192,
    height: 1677,
  },
  bidReview: {
    src: "/images/bid-review.png",
    webpSrc: "/images/bid-review.webp",
    alt: "信鸽投标 AI 标书审查产品界面截图",
    title: "AI 标书审查 · 产品界面",
    width: 3148,
    height: 1677,
  },
} satisfies Record<string, ScreenshotAsset>;
