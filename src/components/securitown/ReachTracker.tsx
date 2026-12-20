"use client";

import { useEffect } from "react";
import { sendSecuritownEvent } from "./analytics";

/** 指定したセクションが画面に入ったら、一度だけ到達イベントを送る(最後のセクションまでの到達率の計測用) */
export function ReachTracker({ targetId, event }: { targetId: string; event: string }) {
  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          sendSecuritownEvent(event);
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [targetId, event]);
  return null;
}
