import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ContactModal, type ContactRequest } from "@/components/ContactModal";
import { downloadFallbackMessage, siteConfig } from "@/config/site";
import { useToast } from "@/context/ToastContext";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

type AppContextValue = {
  openContact: (request?: Omit<ContactRequest, "mode"> & { mode?: ContactRequest["mode"] }) => void;
  closeContact: () => void;
  /** 下载客户端安装包；未配置地址时提示联系客服，不会跳转空白页 */
  openDownload: (source?: AnalyticsEventName) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

function triggerDownload(url: string) {
  // 安装包 / 网盘直链统一走新窗口，避免被浏览器当作页面跳转拦截
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.click();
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

  const openDownload = useCallback<AppContextValue["openDownload"]>(
    (source = "hero_download_click") => {
      trackEvent(source);
      if (siteConfig.downloadUrl) {
        triggerDownload(siteConfig.downloadUrl);
        return;
      }
      notify(downloadFallbackMessage, {
        tone: "warning",
        action: {
          label: "联系客服",
          onClick: () => openContact({ mode: "consult" }),
        },
      });
    },
    [notify, openContact],
  );

  const value = useMemo(
    () => ({ openContact, closeContact, openDownload }),
    [openContact, closeContact, openDownload],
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
