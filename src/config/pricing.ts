export type BillingCycle = "monthly" | "yearly";

export type PricingPlan = {
  id: "personal" | "professional" | "enterprise";
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  /** 按钮文案 */
  ctaLabel: string;
  /** 按钮行为：购买咨询 / 联系销售 */
  ctaAction: "purchase" | "sales";
  recommended: boolean;
  badge?: string;
  features: string[];
  /** 卡片次要说明 */
  note?: string;
};

/**
 * 三档套餐配置，价格与权益统一在此维护。
 * 注意：对外承诺的功能必须以现有系统真实能力为准。
 */
export const pricingPlans: PricingPlan[] = [
  {
    id: "personal",
    name: "个人版",
    tagline: "适合个人投标人员及轻量级用户",
    monthlyPrice: 99,
    yearlyPrice: 990,
    ctaLabel: "立即购买",
    ctaAction: "purchase",
    recommended: false,
    features: [
      "AI 智能标书写作",
      "招标文件智能解析",
      "关键信息抽取",
      "标书大纲生成",
      "AI 标书智写",
      "Word 导出（以现有系统能力为准）",
      "基础文档管理",
    ],
  },
  {
    id: "professional",
    name: "专业版",
    tagline: "适合中小企业和日常有较多投标需求的团队",
    monthlyPrice: 299,
    yearlyPrice: 2990,
    ctaLabel: "立即购买",
    ctaAction: "purchase",
    recommended: true,
    badge: "推荐",
    features: [
      "包含个人版全部功能",
      "AI 智能标书审查",
      "六大维度审查",
      "企业知识库",
      "企业商务素材管理",
      "图片库",
      "企业资料复用",
      "优先客户服务",
    ],
  },
  {
    id: "enterprise",
    name: "企业版",
    tagline: "适合有持续投标需求、需要集中管理企业资料的组织",
    monthlyPrice: 999,
    yearlyPrice: 9990,
    ctaLabel: "联系销售",
    ctaAction: "sales",
    recommended: false,
    features: [
      "包含专业版全部功能",
      "企业资料集中管理",
      "企业级知识库使用",
      "企业专属服务支持",
      "企业使用方案咨询",
      "定制化服务评估",
    ],
    note: "企业团队多人协作能力以实际系统支持为准，可先咨询确认。",
  },
];

/** 年付相对月付的节省说明（仅按价格计算，不构成折扣承诺） */
export function getSavingText(plan: PricingPlan) {
  const fullYear = plan.monthlyPrice * 12;
  if (fullYear <= plan.yearlyPrice) return null;
  return `年付较按月支付节省 ¥${(fullYear - plan.yearlyPrice).toLocaleString("zh-CN")}`;
}

export function getPlanPrice(plan: PricingPlan, cycle: BillingCycle) {
  return cycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice;
}

export function formatPrice(value: number) {
  return value.toLocaleString("zh-CN");
}
