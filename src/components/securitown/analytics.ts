"use client";

import { track } from "@vercel/analytics";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * SecuriTown LPの計測イベントを送る。
 * Vercel Analytics と、GA4(測定IDが設定されているとき)の両方に送る。
 */
export function sendSecuritownEvent(name: string, params: Record<string, string> = {}) {
  try {
    track(name, params);
  } catch {
    /* 計測に失敗してもページの動作は止めない */
  }
  window.gtag?.("event", name, params);
}
