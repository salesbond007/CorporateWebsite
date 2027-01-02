"use client";

import {
  LEAD_PURPOSE_EVENT,
  leadPurposes,
  type LeadPurpose,
} from "@/lib/leadPurpose";
import { cn } from "@/lib/cn";

/**
 * 「出展について相談する」「資料をもらう」ボタン。
 * ページ下部のフォームへ移動し、押したボタンに合わせてフォームの用件を選んでおく。
 * LPのボタンは動きを付けない。
 */
export function LeadButtons() {
  const select = (purpose: LeadPurpose) =>
    window.dispatchEvent(new CustomEvent(LEAD_PURPOSE_EVENT, { detail: purpose }));

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
      {(Object.keys(leadPurposes) as LeadPurpose[]).map((key) => {
        const main = key === "consult";
        return (
          <a
            key={key}
            href="#contact"
            onClick={() => select(key)}
            className={cn(
              "inline-flex h-[4.5rem] w-full items-center justify-center gap-4 whitespace-nowrap border-[3px] border-brand-500 px-6 text-lg font-black tracking-[0.06em] sm:w-auto sm:px-9 md:h-[5.5rem] md:text-xl",
              main
                ? "bg-brand-500 text-white hover:border-brand-600 hover:bg-brand-600"
                : "bg-white text-brand-500 hover:bg-brand-50",
            )}
          >
            {leadPurposes[key]}
            <span
              aria-hidden="true"
              className={cn(
                "grid h-8 w-8 shrink-0 place-items-center rounded-full",
                main ? "bg-white text-brand-500" : "bg-brand-500 text-white",
              )}
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.6}>
                <path d="M6 3l5 5-5 5" />
              </svg>
            </span>
          </a>
        );
      })}
    </div>
  );
}
