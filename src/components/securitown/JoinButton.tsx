"use client";

import { useState } from "react";
import { joinHref } from "@/lib/securitown";
import { cn } from "@/lib/cn";
import { sendSecuritownEvent } from "./analytics";

/**
 * 「無料で参加する」ボタン。
 * - joinHref が空のあいだは「無料で参加する（準備中）」のグレーの押せない見た目にする。
 *   押された回数は計測し、参加したい人の数をCTAを作る前に確かめる。
 * - joinHref を設定すると、ワインレッドのリンクに切り替わる。
 */
export function JoinButton({
  position,
  tone = "light",
  size = "md",
  className,
}: {
  /** 計測用の置き場所(hero / event / closing) */
  position: "hero" | "event" | "closing";
  /** 置く背景の色 */
  tone?: "light" | "dark";
  /** "lg": 少し大きいボタン(最後の呼びかけ) */
  size?: "md" | "lg";
  className?: string;
}) {
  const [noticed, setNoticed] = useState(false);
  const base = cn(
    "inline-flex w-full items-center justify-center font-bold tracking-[0.06em] sm:w-auto",
    size === "lg"
      ? "h-16 px-10 text-base sm:min-w-[22rem] md:h-[4.5rem] md:text-lg"
      : "h-14 px-8 text-[15px] sm:min-w-[18rem]",
  );

  if (joinHref) {
    return (
      <a
        href={joinHref}
        onClick={() => sendSecuritownEvent("securitown_join_click", { position })}
        className={cn(
          base,
          tone === "dark" ? "bg-white text-brand-500 hover:bg-white/90" : "bg-brand-500 text-white hover:bg-brand-600",
          className,
        )}
      >
        無料で参加する
      </a>
    );
  }

  return (
    <div className={cn("flex flex-col items-stretch gap-2 sm:items-start", className)}>
      <button
        type="button"
        aria-disabled="true"
        onClick={() => {
          sendSecuritownEvent("securitown_join_click", { position, status: "preparing" });
          setNoticed(true);
        }}
        className={cn(
          base,
          "cursor-not-allowed border",
          tone === "dark"
            ? "border-white/30 bg-white/10 text-white/60"
            : "border-ink/10 bg-[#E6E6E6] text-ink/45",
        )}
      >
        無料で参加する（準備中）
      </button>
      <p
        role="status"
        className={cn(
          "min-h-[1.25rem] text-xs leading-relaxed",
          tone === "dark" ? "text-white/70" : "text-ink/55",
        )}
      >
        {noticed ? "参加の受付は準備中です。開始まで、もうしばらくお待ちください。" : ""}
      </p>
    </div>
  );
}
