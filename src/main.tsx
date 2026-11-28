import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import App from "@/App";
import "@/styles/globals.css";

const container = document.getElementById("root");

if (!container) {
  throw new Error("未找到 #root 挂载节点");
}

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// 构建阶段已预渲染静态 HTML：优先 hydrate 复用现有 DOM，避免首屏重绘与内容闪烁。
// 开发环境（root 为空）直接客户端渲染。
if (container.hasChildNodes()) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
