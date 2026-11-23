import { useEffect, useRef } from "react";
import { useInView } from "@/hooks/useInView";
import { trackEvent, type AnalyticsEventName } from "@/lib/analytics";

/**
 * 区块曝光埋点：元素首次进入视口时上报一次。
 */
export function useTrackView<T extends HTMLElement = HTMLDivElement>(
  event: AnalyticsEventName,
  payload?: Record<string, unknown>,
) {
  const { ref, inView } = useInView<T>({ threshold: 0.3 });
  const fired = useRef(false);

  useEffect(() => {
    if (!inView || fired.current) return;
    fired.current = true;
    trackEvent(event, payload);
  }, [inView, event, payload]);

  return ref;
}
