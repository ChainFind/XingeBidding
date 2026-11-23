import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ContactModal, type ContactRequest } from "@/components/ContactModal";
import { siteConfig, trialFallbackMessage } from "@/config/site";
import { useToast } from "@/context/ToastContext";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

type AppContextValue = {
  openContact: (request?: Omit<ContactRequest, "mode"> & { mode?: ContactRequest["mode"] }) => void;
  closeContact: () => void;
  /** 打开现有产品系统；未配置地址时给出提示，不会跳转空白页 */
  openTrial: (source?: AnalyticsEventName) => void;
  openLogin: () => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function openInNewTab(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

export function AppProvider({ children }: { children: ReactNode }) {
  const { notify } = useToast();
  const [contactOpen, setContactOpen] = useState(false);
  const [contactRequest, setContactRequest] = useState<ContactRequest | null>(
    null,
  );

  const openContact = useCallback<AppContextValue["openContact"]>(
    (request = {}) => {
      const payload: ContactRequest = { mode: request.mode ?? "consult", plan: request.plan, cycle: request.cycle };
      setContactRequest(payload);
      setContactOpen(true);
      trackEvent("contact_qr_open", {
        mode: payload.mode,
        plan: payload.plan?.id ?? null,
      });
    },
    [],
  );

  const closeContact = useCallback(() => setContactOpen(false), []);

  const openTrial = useCallback<AppContextValue["openTrial"]>(
    (source = "hero_trial_click") => {
      trackEvent(source);
      if (siteConfig.systemUrl) {
        openInNewTab(siteConfig.systemUrl);
        return;
      }
      notify(trialFallbackMessage, {
        tone: "warning",
        action: {
          label: "联系客服",
          onClick: () => openContact({ mode: "consult" }),
        },
      });
    },
    [notify, openContact],
  );

  const openLogin = useCallback(() => {
    trackEvent("header_login_click");
    const url = siteConfig.loginUrl || siteConfig.systemUrl;
    if (url) {
      openInNewTab(url);
      return;
    }
    notify("登录入口正在配置中，请联系微信客服获取账号。", {
      tone: "warning",
      action: {
        label: "联系客服",
        onClick: () => openContact({ mode: "consult" }),
      },
    });
  }, [notify, openContact]);

  const value = useMemo(
    () => ({ openContact, closeContact, openTrial, openLogin }),
    [openContact, closeContact, openTrial, openLogin],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <ContactModal
        open={contactOpen}
        request={contactRequest}
        onClose={closeContact}
      />
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp 必须在 AppProvider 内部使用");
  }
  return ctx;
}
