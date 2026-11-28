import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "@/App";

/**
 * 构建期预渲染入口（仅 Node 环境使用）。
 * 目的：让搜索引擎与社交爬虫在 JS 执行前就能拿到完整页面内容，
 * 同时消除首屏白屏、改善 LCP。
 */
export function render(): string {
  return renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
