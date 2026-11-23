export type AnalyticsEventName =
  | "hero_trial_click"
  | "hero_feature_click"
  | "writing_section_view"
  | "review_section_view"
  | "pricing_view"
  | "pricing_purchase_click"
  | "pricing_cycle_change"
  | "contact_qr_open"
  | "contact_wechat_copy"
  | "contact_phone_copy"
  | "header_trial_click"
  | "writing_trial_click"
  | "cta_trial_click"
  | "mobile_trial_click"
  | "header_login_click"
  | "footer_contact_click"
  | "mobile_bar_click"
  | "pricing_plan_inquiry";

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

/**
 * 轻量埋点占位：当前把事件写入 window.dataLayer 并派发自定义事件，
 * 后续接入百度统计 / GA / 自建统计时，只需在此处补充上报逻辑。
 */
export function trackEvent(
  name: AnalyticsEventName,
  payload?: Record<string, unknown>,
) {
  const detail = { event: name, ...payload, timestamp: Date.now() };

  if (typeof window === "undefined") return;

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(detail);
  window.dispatchEvent(new CustomEvent("xinge:track", { detail }));

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.info("[track]", name, payload ?? {});
  }
}
