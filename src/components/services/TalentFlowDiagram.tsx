import { SecuproMark } from "./SecuproMark";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/*
 * セキュリティ人材LP「案件が集まる仕組み」の図。
 * 上段: 事業会社・コンサル会社(直接の案件) / 提携パートナー(パートナーの案件)
 * 中段: セキュプロ(専任の担当者)
 * 下段: あなた。担当者 ⇄ あなた のやり取りを左右に書く。
 */

/* ------------------------------------------------------------ アイコン */

function Building({ variant, className }: { variant: 0 | 1 | 2; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {variant === 0 ? (
        <g>
          <rect x="10" y="10" width="20" height="32" fill="currentColor" />
          <rect x="30" y="20" width="10" height="22" fill="currentColor" opacity="0.55" />
          {[15, 21, 27, 33].map((y) =>
            [14, 22].map((x) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="4" height="3" fill="#fff" opacity="0.9" />
            )),
          )}
        </g>
      ) : variant === 1 ? (
        <g>
          <path d="M8 42V18l12-8v32z" fill="currentColor" opacity="0.55" />
          <rect x="20" y="6" width="18" height="36" fill="currentColor" />
          {[11, 17, 23, 29].map((y) =>
            [24, 31].map((x) => (
              <rect key={`${x}-${y}`} x={x} y={y} width="3.5" height="3" fill="#fff" opacity="0.9" />
            )),
          )}
        </g>
      ) : (
        <g>
          <rect x="8" y="16" width="32" height="26" fill="currentColor" />
          <path d="M6 18L24 6l18 12z" fill="currentColor" opacity="0.55" />
          {[13, 21, 29].map((x) => (
            <rect key={x} x={x} y="22" width="6" height="8" fill="#fff" opacity="0.9" />
          ))}
          <rect x="20" y="33" width="8" height="9" fill="#fff" opacity="0.9" />
        </g>
      )}
    </svg>
  );
}

function Person({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="17" r="8" fill="currentColor" />
      <path d="M8 44c1.5-9 8-14 16-14s14.5 5 16 14z" fill="currentColor" />
    </svg>
  );
}

/** 担当者(ヘッドセット付き) */
function Agent({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="18" r="8" fill="currentColor" />
      <path d="M8 44c1.5-9 8-14 16-14s14.5 5 16 14z" fill="currentColor" />
      <path
        d="M14 19a10 10 0 0 1 20 0M34 19v3a4 4 0 0 1-4 4h-3"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M24 33l-3 4 3 7 3-7z" fill="#fff" opacity="0.85" />
    </svg>
  );
}

/* ------------------------------------------------------------ 矢印 */

/** 縦の矢印。dashed は点線(あなた→担当者の方向で使う) */
function VArrow({
  dir = "down",
  dashed = false,
  className,
}: {
  dir?: "down" | "up";
  dashed?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 16 64" className={cn("w-4", className)} aria-hidden="true" preserveAspectRatio="none">
      <line
        x1="8"
        y1={dir === "down" ? 2 : 14}
        x2="8"
        y2={dir === "down" ? 50 : 62}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray={dashed ? "5 5" : "6 6"}
        className={dashed ? "animate-dash-flow [animation-direction:reverse]" : "animate-dash-flow"}
      />
      {/* 矢印に沿って流れる光の粒 */}
      <circle cx="8" r="3.2" fill="currentColor">
        <animate
          attributeName="cy"
          from={dir === "down" ? 2 : 60}
          to={dir === "down" ? 48 : 14}
          dur="1.8s"
          repeatCount="indefinite"
        />
        <animate attributeName="opacity" values="0;1;1;0" dur="1.8s" repeatCount="indefinite" />
      </circle>
      {dir === "down" ? (
        <path d="M2 48l6 12 6-12z" fill="currentColor" />
      ) : (
        <path d="M2 16L8 4l6 12z" fill="currentColor" />
      )}
    </svg>
  );
}

/* ------------------------------------------------------------ 上段の箱 */

function SourceBox({
  title,
  caption,
  dashed,
  tone,
}: {
  title: string;
  caption: string;
  dashed?: boolean;
  tone: "deep" | "soft";
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        className={cn(
          "relative w-full px-3 pb-4 pt-6 sm:px-5",
          dashed
            ? "border-2 border-dashed border-brand-200 bg-white"
            : "border border-brand-100 bg-brand-50/60",
        )}
      >
        <span
          className={cn(
            "absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 text-[11px] font-bold text-white sm:text-xs",
            tone === "deep" ? "bg-brand-500" : "bg-brand-400",
          )}
        >
          {title}
        </span>
        <div
          className={cn(
            "flex items-end justify-center gap-1.5 sm:gap-3",
            tone === "deep" ? "text-brand-500" : "text-brand-300",
          )}
        >
          {([0, 1, 2] as const).map((v) => (
            <Building
              key={v}
              variant={v}
              className={cn("h-9 w-9 sm:h-12 sm:w-12", v === 2 && "hidden sm:block")}
            />
          ))}
        </div>
      </div>
      <VArrow className="mt-1 h-10 text-brand-300 sm:h-12" />
      <span className="bg-white px-3 py-1 text-[12px] font-bold text-ink ring-1 ring-brand-100 sm:text-[13px]">
        {caption}
      </span>
      <VArrow className="mt-1 h-8 text-brand-300 sm:h-10" />
    </div>
  );
}

/* ------------------------------------------------------------ 図の中の説明 */

function Note({ no, title, children }: { no: string; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3 sm:gap-4">
      <span className="grid h-8 w-8 shrink-0 place-items-center bg-[linear-gradient(135deg,#E0577D,#7A1E35)] text-[12px] font-black text-white [font-family:var(--font-lp-mono),ui-monospace,monospace] sm:h-9 sm:w-9">
        {no}
      </span>
      <div className="min-w-0">
        <p className="text-[15px] font-black leading-snug text-ink [word-break:auto-phrase] sm:text-base">{title}</p>
        <p className="mt-1 text-[13px] leading-[1.85] text-ink/70 sm:text-sm">{children}</p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ 本体 */

export function TalentFlowDiagram() {
  return (
    <figure
      aria-label="案件が集まる仕組みの図"
      className="relative bg-white p-5 shadow-[0_30px_70px_-40px_rgba(122,30,53,0.45)] sm:p-8 md:p-10"
    >
      {/* 説明1: 案件の出どころ */}
      <Reveal variant="up" className="mb-8 border-l-2 border-brand-200 bg-brand-50/50 py-4 pl-4 pr-4 sm:mb-10 sm:pl-5">
        <Note no="01" title="直接の案件も、パートナーの案件も">
          企業から直接いただく案件に加えて、提携パートナーの案件もまとめて扱っています。
        </Note>
      </Reveal>

      {/* 上段: 案件の出どころ */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <Reveal variant="up">
          <SourceBox title="事業会社・コンサル会社" caption="直接の案件" tone="deep" />
        </Reveal>
        <Reveal variant="up" delay={150}>
          <SourceBox title="提携パートナー" caption="提携パートナーの案件" dashed tone="soft" />
        </Reveal>
      </div>

      {/* 中段: セキュプロ(専任の担当者) */}
      <Reveal variant="scale" delay={300}>
      <div className="group relative overflow-hidden ring-1 ring-brand-200 sm:flex">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 animate-sheen bg-white/20"
        />
        <div className="flex items-center justify-center gap-2.5 bg-[linear-gradient(135deg,#A83B57,#7A1E35)] px-6 py-4 text-white sm:w-[38%] sm:py-6">
          <SecuproMark ring className="h-10 w-10 sm:h-12 sm:w-12" />
          <span className="text-xl font-black tracking-wide sm:text-2xl">セキュプロ</span>
        </div>
        <div className="flex flex-1 items-center justify-center gap-3 bg-brand-50/70 px-5 py-4 sm:py-6">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand-500 ring-1 ring-brand-100">
            <Agent className="h-8 w-8" />
          </span>
          <span className="text-lg font-black text-ink sm:text-xl">専任の担当者</span>
        </div>
      </div>
      </Reveal>

      {/* 説明2: やり取りの窓口(セキュプロの帯にくっつけて置く) */}
      <Reveal variant="up" delay={380} className="border-x border-b border-brand-200 bg-white px-4 py-4 sm:px-6">
        <Note no="02" title="面倒なやり取りは、すべて当社が窓口">
          案件探し、条件・単価の交渉、契約、請求のやり取りは、すべて当社が窓口になります。あなたは仕事に集中できます。
        </Note>
      </Reveal>

      {/* 担当者 ⇄ あなた */}
      <Reveal variant="up" delay={450} className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-4 sm:gap-6 sm:py-5">
        <div className="justify-self-end">
          <p className="mb-1.5 text-right text-[10px] font-bold tracking-wider text-brand-400 sm:text-[11px]">
            担当者から
          </p>
          <ul className="space-y-1.5">
            {["案件のご案内", "条件・単価の交渉", "契約"].map((t) => (
              <li
                key={t}
                className="bg-brand-500 px-3 py-1 text-right text-[12px] font-bold text-white sm:px-4 sm:text-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-2 sm:gap-3">
          <VArrow dir="down" className="h-28 text-brand-500 sm:h-32" />
          <VArrow dir="up" dashed className="h-28 text-brand-300 sm:h-32" />
        </div>
        <div className="justify-self-start">
          <p className="mb-1.5 text-[10px] font-bold tracking-wider text-brand-400 sm:text-[11px]">
            あなたから
          </p>
          <ul className="space-y-1.5">
            {["案件の相談", "次の案件の相談"].map((t) => (
              <li
                key={t}
                className="border border-dashed border-brand-300 bg-white px-3 py-1 text-[12px] font-bold text-brand-500 sm:px-4 sm:text-sm"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      {/* 下段: あなた */}
      <Reveal variant="scale" delay={600}>
      <div className="flex flex-col items-center">
        <span className="relative grid h-20 w-20 place-items-center rounded-full bg-[linear-gradient(135deg,#FBEAEE,#F3CDD6)] text-brand-500 ring-4 ring-white shadow-[0_12px_28px_-14px_rgba(122,30,53,0.6)]">
          <span className="absolute inset-0 animate-pulse-ring rounded-full ring-2 ring-brand-200" aria-hidden="true" />
          <Person className="h-11 w-11" />
        </span>
        <span className="mt-2 text-lg font-black text-ink">あなた</span>
      </div>
      </Reveal>

      <figcaption className="sr-only">
        事業会社・コンサル会社から直接いただく案件と、提携パートナーの案件が、セキュプロの専任の担当者に集まります。担当者からあなたへは、案件のご案内、条件・単価の交渉、契約を行います。あなたから担当者へは、案件の相談や次の案件の相談ができます。
      </figcaption>
    </figure>
  );
}
