export const siteConfig = {
  brandName: "信鸽投标",
  englishName: "Xinge Bid",
  slogan: "信鸽投标，使命必达",
  brandDescription:
    "从招标文件解析到标书智能生成，再到投标文件多维度审查，信鸽投标为企业提供一站式 AI 投标辅助工具。",
  /**
   * 客户端安装包下载地址（exe / 网盘直链均可）。
   * 配置后「下载客户端」按钮将直接触发下载/跳转；留空时改用 latestRelease 自动获取最新版。
   */
  downloadUrl: "",
  /** 安装包展示版本号，用于下载区文案 */
  downloadVersion: "V1.1",
  /**
   * 自动从 AtomGit Releases 获取最新安装包下载地址。
   * 仅当 downloadUrl 留空时启用；repo 留空则禁用自动获取，回退到联系客服兜底。
   * 页面上会动态请求 API 获取最新 release；同时 npm run build 会执行
   * scripts/fetch-latest-release.mjs 把当时最新的安装包地址快照到
   * public/latest-release.json 随站点部署——API 限流/不可用时按钮仍可用。
   * 发版后重新构建部署即可，无需手改代码。
   */
  latestRelease: {
    repo: "findchain/XingeBidding",
    assetName: "SmartInvestSetup.exe",
    apiBase: "https://api.atomgit.com/api/v5",
  },
  logo: "/images/logo.png",
  /** 浏览器标签图标与分享图标 */
  favicon: "/favicon.png",
  /** 页脚备案号，上线前填写 */
  icp: "",
  /** 公安备案号，可选 */
  policeRecord: "",
  /** 客服邮箱（此处与 contact.ts 保持同步维护即可） */
  siteDomain: "https://xinge.chainfind.org",
  copyrightOwner: "信鸽投标",
} as const;

export const downloadFallbackMessage =
  "安装包下载地址正在配置，请联系微信客服获取安装包。";
