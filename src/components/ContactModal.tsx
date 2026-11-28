import { useEffect, useState, type ReactNode } from "react";
import { Check, Copy, Mail, MessageCircle, Phone } from "lucide-react";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import {
  contactConfig,
  displayOrPlaceholder,
} from "@/config/contact";
import { formatPrice } from "@/config/pricing";
import type { BillingCycle, PricingPlan } from "@/config/pricing";
import { trackEvent } from "@/lib/analytics";
import { copyText } from "@/lib/copy";
import { useToast } from "@/context/ToastContext";
import { cn } from "@/lib/cn";

export type ContactMode = "purchase" | "sales" | "consult";

export type ContactRequest = {
  mode: ContactMode;
  plan?: PricingPlan;
  cycle?: BillingCycle;
};

type ContactModalProps = {
  open: boolean;
  request: ContactRequest | null;
  onClose: () => void;
};

const modeCopy: Record<
  ContactMode,
  { title: string; subtitle: string }
> = {
  purchase: {
    title: contactConfig.purchaseModalTitle,
    subtitle: contactConfig.purchaseModalSubtitle,
  },
  sales: {
    title: "企业版咨询",
    subtitle: "添加微信或电话联系，获取企业使用方案与报价建议。",
  },
  consult: {
    title: "咨询信鸽投标",
    subtitle: "添加微信，了解套餐详情及客户端安装与授权方式。",
  },
};

export function ContactModal({ open, request, onClose }: ContactModalProps) {
  const { notify } = useToast();
  const [copied, setCopied] = useState<"wechat" | "phone" | null>(null);

  useEffect(() => {
    if (!open) setCopied(null);
  }, [open]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(null), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  if (!open || !request) return null;

  const copy = modeCopy[request.mode];
  const plan = request.plan;
  const cycle = request.cycle ?? "monthly";

  const handleCopy = async (kind: "wechat" | "phone") => {
    const value =
      kind === "wechat" ? contactConfig.wechatId : contactConfig.phone;

    if (!value) {
      notify(
        kind === "wechat"
          ? "微信号暂未配置，请先通过二维码联系客服。"
          : "联系电话暂未配置，请先通过微信联系客服。",
        { tone: "warning" },
      );
      return;
    }

    const ok = await copyText(value);
    if (!ok) {
      notify("复制失败，请手动选择文字复制。", { tone: "warning" });
      return;
    }

    setCopied(kind);
    trackEvent(
      kind === "wechat" ? "contact_wechat_copy" : "contact_phone_copy",
      { plan: plan?.id ?? null },
    );
    notify(kind === "wechat" ? "微信号已复制" : "联系电话已复制", {
      tone: "success",
    });
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      ariaLabel={copy.title}
      className="sm:max-w-md"
    >
      <div className="px-6 pb-6 pt-8 sm:px-7">
        <div className="flex items-center gap-2 text-xs font-medium text-brand-dark">
          <span className="grid size-6 place-items-center rounded-full bg-brand-light">
            <MessageCircle className="size-3.5" strokeWidth={2.2} />
          </span>
          信鸽投标 · 下载安装 + 人工授权
        </div>

        <h3 className="mt-3 pr-6 text-xl font-semibold leading-8 text-ink">
          {copy.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-ink-body">{copy.subtitle}</p>

        {plan ? (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-brand/20 bg-brand-light/70 px-4 py-3">
            <div>
              <p className="text-sm font-semibold text-ink">{plan.name}</p>
              <p className="mt-0.5 text-xs text-ink-body">
                {cycle === "monthly" ? "月付" : "年付"} · 含授权开通
              </p>
            </div>
            <p className="text-lg font-semibold text-brand-dark">
              ¥{formatPrice(cycle === "monthly" ? plan.monthlyPrice : plan.yearlyPrice)}
              <span className="ml-0.5 text-xs font-normal text-ink-body">
                /{cycle === "monthly" ? "月" : "年"}
              </span>
            </p>
          </div>
        ) : null}

        <div className="mt-5 flex flex-col items-center gap-2 rounded-2xl border border-line bg-surface-muted p-4">
          <img
            src={contactConfig.wechatQrCode}
            alt="信鸽投标客服微信二维码"
            className="size-[180px] rounded-xl bg-white object-contain"
            loading="lazy"
          />
          <p className="text-xs text-ink-muted">
            {contactConfig.customerServiceText}
          </p>
        </div>

        <div className="mt-4 divide-y divide-line rounded-xl border border-line">
          <ContactRow
            icon={<MessageCircle className="size-4 text-brand" />}
            label="微信号"
            value={displayOrPlaceholder(contactConfig.wechatId)}
            onCopy={() => handleCopy("wechat")}
            copied={copied === "wechat"}
          />
          <ContactRow
            icon={<Phone className="size-4 text-brand" />}
            label="联系电话"
            value={displayOrPlaceholder(contactConfig.phone)}
            onCopy={() => handleCopy("phone")}
            copied={copied === "phone"}
          />
          <ContactRow
            icon={<Mail className="size-4 text-brand" />}
            label="客服邮箱"
            value={displayOrPlaceholder(contactConfig.email)}
            copyable={false}
          />
        </div>

        <p className="mt-3 text-xs leading-5 text-ink-muted">
          客服服务时间：{contactConfig.serviceTime}　·　添加微信时请备注「套餐咨询」，便于快速处理。
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <Button
            variant="primary"
            size="md"
            onClick={() => handleCopy("wechat")}
            className="w-full"
          >
            {copied === "wechat" ? (
              <Check className="size-4" strokeWidth={2.4} />
            ) : (
              <Copy className="size-4" strokeWidth={2} />
            )}
            复制微信号
          </Button>
          <Button
            variant="secondary"
            size="md"
            onClick={() => handleCopy("phone")}
            className="w-full"
          >
            {copied === "phone" ? (
              <Check className="size-4" strokeWidth={2.4} />
            ) : (
              <Phone className="size-4" strokeWidth={2} />
            )}
            复制电话
          </Button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-3 w-full rounded-xl py-2 text-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          关闭窗口
        </button>
      </div>
    </Modal>
  );
}

function ContactRow({
  icon,
  label,
  value,
  onCopy,
  copied,
  copyable = true,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  onCopy?: () => void;
  copied?: boolean;
  copyable?: boolean;
}) {
  const isPlaceholder = value === "待填写";

  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <div className="flex items-center gap-2.5">
        <span className="grid size-7 place-items-center rounded-lg bg-brand-light">
          {icon}
        </span>
        <div>
          <p className="text-xs text-ink-muted">{label}</p>
          <p
            className={cn(
              "text-sm font-medium",
              isPlaceholder ? "text-ink-muted" : "text-ink",
            )}
          >
            {value}
          </p>
        </div>
      </div>
      {copyable ? (
        <button
          type="button"
          onClick={onCopy}
          className={cn(
            "inline-flex items-center gap-1 rounded-lg border border-line px-2.5 py-1.5 text-xs text-ink-body transition-colors",
            "hover:border-brand/40 hover:bg-brand-light hover:text-brand-dark",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40",
          )}
        >
          {copied ? (
            <Check className="size-3.5" strokeWidth={2.4} />
          ) : (
            <Copy className="size-3.5" strokeWidth={2} />
          )}
          {copied ? "已复制" : "复制"}
        </button>
      ) : null}
    </div>
  );
}
