import { Download, MessageCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { trackEvent } from "@/lib/analytics";

/** 移动端固定在底部的转化操作栏，桌面端隐藏 */
export function MobileBottomBar() {
  const { openContact, openDownload } = useApp();

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2.5 backdrop-blur-md md:hidden">
      <div className="flex items-stretch gap-3">
        <button
          type="button"
          onClick={() => {
            trackEvent("mobile_bar_click", { target: "contact" });
            openContact({ mode: "consult" });
          }}
          className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-brand/30 bg-brand-light text-sm font-medium text-brand-dark transition-colors active:bg-brand-light/70"
        >
          <MessageCircle className="size-4" strokeWidth={2.2} />
          咨询客服
        </button>
        <button
          type="button"
          onClick={() => {
            trackEvent("mobile_bar_click", { target: "download" });
            openDownload("mobile_download_click");
          }}
          className="flex h-11 flex-1 items-center justify-center gap-1.5 rounded-xl bg-brand text-sm font-medium text-white shadow-[0_8px_20px_-10px_rgba(0,145,106,0.9)] transition-colors active:bg-brand-dark"
        >
          <Download className="size-4" strokeWidth={2.2} />
          下载客户端
        </button>
      </div>
    </div>
  );
}
