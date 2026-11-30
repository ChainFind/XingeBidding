import {
  createContext,
  useCallback,
  useContext,
  useEffect,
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
  /** 下载客户端安装包；优先静态 downloadUrl，其次最新 release 直链，均不可用时提示联系客服 */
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

type ReleaseAsset = { name?: string; browser_download_url?: string };
type ReleaseInfo = { prerelease?: boolean; created_at?: string; assets?: ReleaseAsset[] };

function findAssetUrl(release: ReleaseInfo | null | undefined, assetName: string): string | null {
  const asset = release?.assets?.find((a) => a.name === assetName);
  return asset?.browser_download_url ?? null;
}

/** /releases 列表按创建时间升序返回，取最新一条：优先非 prerelease，按 created_at 比较 */
function pickLatestRelease(releases: ReleaseInfo[]): ReleaseInfo | null {
  if (releases.length === 0) return null;
  const newestFirst = (a: ReleaseInfo, b: ReleaseInfo) =>
    new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime();
  const stable = releases.filter((r) => !r.prerelease);
  const pool = stable.length > 0 ? stable : releases;
  return [...pool].sort(newestFirst)[0] ?? null;
}

/** 构建时解析的安装包快照（scripts/fetch-latest-release.mjs 生成，同源静态文件） */
async function fetchBuildTimeReleaseUrl(): Promise<string | null> {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}latest-release.json`, {
      cache: "no-cache",
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { url?: string };
    return typeof data?.url === "string" && data.url ? data.url : null;
  } catch {
    return null;
  }
}

async function fetchLatestReleaseUrl(): Promise<string | null> {
  const { repo, assetName, apiBase } = siteConfig.latestRelease;
  if (!repo) return null;
  try {
    // 1) 首选 /releases/latest：服务端直接返回最新非 prerelease release
    const latestRes = await fetch(`${apiBase}/repos/${repo}/releases/latest`);
    if (latestRes.ok) {
      const url = findAssetUrl((await latestRes.json()) as ReleaseInfo, assetName);
      if (url) return url;
    }
    // 2) 兜底 /releases 列表：需按 created_at 选最新，不能取数组第一项
    const listRes = await fetch(`${apiBase}/repos/${repo}/releases`);
    if (!listRes.ok) return null;
    const releases = (await listRes.json()) as ReleaseInfo[];
    if (!Array.isArray(releases)) return null;
    return findAssetUrl(pickLatestRelease(releases), assetName);
  } catch {
    return null;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const { notify } = useToast();
  const [contactOpen, setContactOpen] = useState(false);
  const [contactRequest, setContactRequest] = useState<ContactRequest | null>(
    null,
  );
  const [latestUrl, setLatestUrl] = useState<string | null>(null);
  const [latestResolved, setLatestResolved] = useState(false);

  useEffect(() => {
    if (siteConfig.downloadUrl) return;
    let cancelled = false;
    (async () => {
      // 1) 动态获取：API 可用时拿到真正最新的 release
      const url = await fetchLatestReleaseUrl();
      // 2) 兜底：构建时解析的安装包快照（不受 API 限流/不可用影响）
      const resolved = url ?? (await fetchBuildTimeReleaseUrl());
      if (cancelled) return;
      setLatestUrl(resolved);
      setLatestResolved(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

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
      if (latestUrl) {
        triggerDownload(latestUrl);
        return;
      }
      if (!latestResolved) {
        notify("正在获取最新安装包地址，请稍后再次点击", { tone: "info" });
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
    [notify, openContact, latestUrl, latestResolved],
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
