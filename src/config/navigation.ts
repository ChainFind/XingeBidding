export type NavItem = {
  id: string;
  label: string;
};

/** 顶部导航菜单：id 对应首页各区块的锚点 */
export const navItems: NavItem[] = [
  { id: "top", label: "首页" },
  { id: "ai-writing", label: "AI标书写作" },
  { id: "ai-review", label: "AI标书审查" },
  { id: "advantages", label: "产品优势" },
  { id: "pricing", label: "价格方案" },
  { id: "faq", label: "常见问题" },
];

/** 页脚导航分组 */
export const footerNavGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "产品",
    items: [
      { id: "ai-writing", label: "AI 标书写作" },
      { id: "ai-review", label: "AI 标书审查" },
      { id: "knowledge-base", label: "企业知识库" },
      { id: "workflow", label: "产品工作流程" },
    ],
  },
  {
    title: "价格与服务",
    items: [
      { id: "pricing", label: "价格方案" },
      { id: "scenarios", label: "应用场景" },
      { id: "faq", label: "常见问题" },
      { id: "contact", label: "联系我们" },
    ],
  },
];
