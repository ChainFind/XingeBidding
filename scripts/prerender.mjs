/**
 * 构建后预渲染（SSG）：把 React 页面渲染成静态 HTML 写回 dist/index.html。
 *
 * 为什么需要：本项目是纯客户端渲染的 SPA，直接部署时源码里只有一个空的
 * <div id="root"></div>，搜索引擎（尤其是百度、以及不做 JS 渲染的爬虫）
 * 抓不到任何正文。预渲染后，标题、正文、图片 alt、全部文案都会出现在
 * HTML 源码里，前端再用 hydrateRoot 接管交互，视觉与交互不变。
 *
 * 用法：npm run build（vite build 之后自动执行）
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const projectRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const distIndexPath = path.join(projectRoot, "dist", "index.html");
const BODY_END = "</body>";

const vite = await createServer({
  root: projectRoot,
  server: { middlewareMode: true, hmr: false, host: "127.0.0.1" },
  appType: "custom",
  logLevel: "warn",
});

try {
  const { render } = await vite.ssrLoadModule("/src/entry-server.tsx");
  const appHtml = render();

  const template = await readFile(distIndexPath, "utf8");
  const rootStart = template.indexOf('<div id="root">');
  const bodyEnd = template.lastIndexOf(BODY_END);
  if (rootStart === -1 || bodyEnd === -1) {
    throw new Error(
      "未在 dist/index.html 中找到 React 挂载点，请先执行 vite build 生成最新的 dist。",
    );
  }

  // 预渲染结果写入 body 末尾的 #root（重复执行也幂等）
  // 注意：React 序列化 <source srcSet> 时输出 camelCase，这里统一成标准小写属性名
  const html = (
    template.slice(0, rootStart) +
    `<div id="root">${appHtml}</div>\n  ` +
    template.slice(bodyEnd)
  ).replaceAll(" srcSet=", " srcset=");
  await writeFile(distIndexPath, html, "utf8");

  const sizeKb = (Buffer.byteLength(html, "utf8") / 1024).toFixed(1);
  console.log(`[prerender] 静态 HTML 已生成：dist/index.html（${sizeKb} KB）`);
} finally {
  await vite.close();
}
