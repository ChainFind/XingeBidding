export const siteConfig = {
  brandName: "信鸽投标",
  englishName: "Xinge Bid",
  slogan: "让 AI 帮你写标书，让每一次投标更高效",
  brandDescription:
    "从招标文件解析到标书智能生成，再到投标文件多维度审查，信鸽投标为企业提供一站式 AI 投标辅助工具。",
  /**
   * 客户端安装包下载地址（exe / 网盘直链均可）。
   * 配置后「下载客户端」按钮将直接触发下载/跳转；留空时提示联系客服获取安装包。
   */
  downloadUrl: "",
  /** 安装包展示版本号，用于下载区文案 */
  downloadVersion: "V1.1",
  logo: "/images/logo.png",
  /** 浏览器标签图标与分享图标 */
  favicon: "/favicon.png",
  /** 页脚备案号，上线前填写 */
  icp: "",
  /** 公安备案号，可选 */
  policeRecord: "",
  /** 客服邮箱（此处与 contact.ts 保持同步维护即可） */
  siteDomain: "https://www.xingebid.com",
  copyrightOwner: "信鸽投标",
} as const;

export const downloadFallbackMessage =
  "安装包下载地址正在配置，请联系微信客服获取安装包。";
