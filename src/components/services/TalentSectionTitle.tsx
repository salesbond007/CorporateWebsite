import type React from "react";
import { Reveal } from "@/components/ui/Reveal";

/** 手書き風の数字(01 など)に使う書体。ページ側で --font-lp-script を読み込む */
export const SCRIPT_FONT = "[font-family:var(--font-lp-script),cursive]";

/**
 * セキュリティ人材LPの見出し。ワインのグラデーション文字 + 点線。
 * 例: セキュプロが選ばれる理由
 */
export function TalentSectionTitle({
  ja,
  lead,
  as: Tag = "h2",
}: {
  ja: React.ReactNode;
  lead?: React.ReactNode;
  as?: "h2" | "h3";
}) {
  return (
    <Reveal variant="up" className="text-center">
      <Tag className="bg-[linear-gradient(100deg,#7A1E35,#B23A5C_55%,#D2667F)] bg-clip-text text-[clamp(1.75rem,4.6vw,2.75rem)] font-black leading-[1.45] tracking-[0.06em] text-transparent [word-break:auto-phrase]">
        {ja}
      </Tag>
      {lead ? <p className="mt-4 text-[clamp(0.95rem,1.8vw,1.05rem)] font-medium leading-[1.9] tracking-[0.08em] text-ink/70">{lead}</p> : null}
      <span
        aria-hidden="true"
        className="mx-auto mt-6 block h-px w-[min(34rem,80%)] border-t border-dotted border-ink/25"
      />
    </Reveal>
  );
}

/** 角のやわらかい形(背景の飾り) */
export function SoftBlobs({ flip = false }: { flip?: boolean }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${flip ? "-scale-x-100" : ""}`}>
      <svg viewBox="0 0 400 300" className="absolute -right-24 -top-16 w-[28rem] max-w-[70vw] opacity-80">
        <defs>
          <linearGradient id="blob-a" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#F9E3EA" />
            <stop offset="1" stopColor="#EFCFDD" />
          </linearGradient>
        </defs>
        <path d="M120 10 C 210 -20 330 10 380 80 C 420 140 390 240 300 270 C 220 296 180 230 130 200 C 70 165 10 140 30 80 C 45 40 80 22 120 10z" fill="url(#blob-a)" />
      </svg>
      <svg viewBox="0 0 400 300" className="absolute -bottom-24 -left-28 w-[26rem] max-w-[65vw] opacity-70">
        <defs>
          <linearGradient id="blob-b" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#F3D6E0" />
            <stop offset="1" stopColor="#FBEFF3" />
          </linearGradient>
        </defs>
        <path d="M80 40 C 150 0 260 20 320 70 C 380 120 370 220 290 260 C 210 300 110 280 60 220 C 10 160 20 75 80 40z" fill="url(#blob-b)" />
      </svg>
    </div>
  );
}
