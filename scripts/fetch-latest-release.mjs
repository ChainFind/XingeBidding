/**
 * 构建时从 AtomGit Releases 解析最新安装包地址，写入 public/latest-release.json。
 *
 * 为什么需要：浏览器端直接请求 AtomGit 公开 API 时走的是平台共享匿名账号，
 * 配额耗尽会返回 429，导致「下载客户端」按钮退化为联系客服兜底提示。
 * 构建期解析后，安装包地址作为同源静态文件随站点部署，运行时不再依赖 API 可用性。
 * 浏览器端仍会优先动态获取（拿到比本次部署更新的 release），API 不可用时回退到此快照。
 *
 * 用法：npm run build（tsc 之前自动执行）
 * 可选环境变量 ATOMGIT_TOKEN：设置后走认证 API（独立配额，不受匿名限流影响）。
 *
 * 解析失败不阻断构建：保留已有快照文件（如有），否则写入空快照。
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(fileURLToPath(new URL("..", import.meta.url)));
const siteConfigPath = path.join(projectRoot, "src/config/site.ts");
const outputJsonPath = path.join(projectRoot, "public/latest-release.json");

const token = process.env.ATOMGIT_TOKEN || "";
const RETRIES = 3;
const RETRY_DELAY_MS = 10_000;

/** 从 site.ts 的 latestRelease 配置块中提取 repo / assetName / apiBase */
function extractLatestReleaseConfig(source) {
  const block = source.match(/latestRelease:\s*\{([\s\S]*?)\}/);
  if (!block) return null;
  const pick = (key) => {
    const m = block[1].match(new RegExp(`${key}:\\s*"([^"]*)"`, "i"));
    return m ? m[1] : "";
  };
  const repo = pick("repo");
  const assetName = pick("assetName");
  const apiBase = pick("apiBase").replace(/\/+$/, "");
  if (!repo || !assetName || !apiBase) return null;
  return { repo, assetName, apiBase };
}

async function fetchJson(url) {
  const res = await fetch(url, {
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    redirect: "follow",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

/** /releases 列表按创建时间升序返回，取最新一条：优先非 prerelease，按 created_at 比较 */
function pickLatestRelease(releases) {
  const newestFirst = (a, b) =>
    new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
  const stable = releases.filter((r) => !r.prerelease);
  const pool = stable.length > 0 ? stable : releases;
  return [...pool].sort(newestFirst)[0] ?? null;
}

async function resolveLatestReleaseUrl({ repo, assetName, apiBase }) {
  let lastError;
  for (let attempt = 1; attempt <= RETRIES; attempt++) {
    try {
      // 1) 首选 /releases/latest：服务端直接返回最新非 prerelease release
      let release = null;
      try {
        release = await fetchJson(`${apiBase}/repos/${repo}/releases/latest`);
      } catch {
        release = null; // 接口 404/异常时走列表兜底
      }
      let asset = release?.assets?.find((a) => a.name === assetName);
      if (!asset) {
        // 2) 兜底 /releases 列表：按 created_at 选最新，不能取数组第一项
        const releases = await fetchJson(`${apiBase}/repos/${repo}/releases`);
        if (!Array.isArray(releases) || releases.length === 0) {
          throw new Error("releases 列表为空");
        }
        const latest = pickLatestRelease(releases);
        asset = latest?.assets?.find((a) => a.name === assetName);
        release = latest ?? release;
      }
      if (asset?.browser_download_url) {
        return { tag: release?.tag_name ?? "", url: asset.browser_download_url };
      }
      // API 可用但没有匹配的 asset：属配置问题，重试无意义
      throw new Error(`release 中未找到 asset: ${assetName}`);
    } catch (err) {
      lastError = err;
      const msg = String(err?.message ?? "");
      // 非网络/限流类错误（如 asset 不存在、列表为空）直接终止重试
      if (msg.includes("未找到 asset") || msg.includes("列表为空")) break;
      if (attempt < RETRIES) {
        console.warn(`[latest-release] 第 ${attempt} 次尝试失败（${msg}），${RETRY_DELAY_MS / 1000}s 后重试`);
        await new Promise((r) => setTimeout(r, RETRY_DELAY_MS));
      }
    }
  }
  throw lastError ?? new Error("解析最新 release 失败");
}

async function writeSnapshot(payload) {
  await writeFile(outputJsonPath, JSON.stringify(payload, null, 2) + "\n", "utf8");
}

async function main() {
  const config = extractLatestReleaseConfig(await readFile(siteConfigPath, "utf8"));
  if (!config) {
    console.warn("[latest-release] 无法从 site.ts 解析 latestRelease 配置，跳过");
    return;
  }
  try {
    const { tag, url } = await resolveLatestReleaseUrl(config);
    await writeSnapshot({ tag, url, resolvedAt: new Date().toISOString() });
    console.log(`[latest-release] 已解析最新安装包 ${tag} -> ${url}`);
  } catch (err) {
    let kept = false;
    try {
      const existing = JSON.parse(await readFile(outputJsonPath, "utf8"));
      if (existing?.url) kept = true;
    } catch {
      // 无已有快照
    }
    if (kept) {
      console.warn(`[latest-release] 解析失败（${err?.message}），沿用已有快照`);
    } else {
      await writeSnapshot({ tag: "", url: "", resolvedAt: null });
      console.warn(`[latest-release] 解析失败（${err?.message}），写入空快照`);
    }
  }
}

await main();
