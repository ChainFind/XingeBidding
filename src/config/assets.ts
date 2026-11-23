/**
 * 产品截图资源统一配置。
 * 正式上线前，把设计稿/真实截图放到 public/images/ 下并替换下面的 src 即可。
 * 建议尺寸：1600x1000，png 格式，不要拉伸变形。
 */
export type ScreenshotAsset = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

export const screenshotAssets = {
  aiWriting: {
    src: "/images/ai-writing.svg",
    alt: "信鸽投标 AI 标书写作产品界面截图",
    title: "AI 标书写作 · 产品界面",
    width: 1600,
    height: 1000,
  },
  bidReview: {
    src: "/images/bid-review.svg",
    alt: "信鸽投标 AI 标书审查产品界面截图",
    title: "AI 标书审查 · 产品界面",
    width: 1600,
    height: 1000,
  },
} satisfies Record<string, ScreenshotAsset>;
