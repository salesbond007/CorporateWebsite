"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** 画面最上部に表示する、スクロール量に応じて伸びるプログレスバー */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  /* セキュリティ人材LPはグラデーションを使わず単色にする */
  const solid = /\/services\/security-talent\/?$/.test(usePathname() ?? "");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = ref.current;
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      el.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px] origin-left scale-x-0 ${
        solid ? "bg-brand-500" : "bg-gradient-to-r from-brand-700 via-brand-400 to-brand-200"
      }`}
    />
  );
}
