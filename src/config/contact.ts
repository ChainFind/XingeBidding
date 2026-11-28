/**
 * 联系与转化信息统一配置。
 * 上线前必须补全：微信二维码、微信号、联系电话、客服邮箱。
 */
export const contactConfig = {
  /** 微信二维码图片，正式上线前替换为真实二维码（建议 500x500 png） */
  wechatQrCode: "/images/contact-qrcode.svg",
  wechatId: "",
  phone: "",
  email: "",
  customerServiceText: "欢迎咨询信鸽投标产品及套餐",
  /** 客服在线时间说明 */
  serviceTime: "工作日 9:00 - 18:00",
  /** 购买咨询弹窗标题与说明 */
  purchaseModalTitle: "选择信鸽投标，开启高效投标工作。",
  purchaseModalSubtitle: "请添加微信咨询套餐与客户端授权开通。",
} as const;

export const contactPlaceholder = "待填写";

export function displayOrPlaceholder(value: string) {
  return value && value.trim().length > 0 ? value : contactPlaceholder;
}
