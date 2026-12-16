import { SecuproMark } from "./SecuproMark";
import { cn } from "@/lib/cn";

/*
 * セキュリティ人材LP「セキュプロの強み」の図(3点)。
 * 数値や企業名は実績ではなくイメージ。具体的な単価・社名は入れない。
 */

function Frame({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(150deg,rgba(255,255,255,0.08)_0%,rgba(242,139,166,0.08)_100%)] p-5 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-8",
        className,
      )}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#E0577D] opacity-30 blur-3xl" />
      <div className="relative">{children}</div>
    </div>
  );
}

function Avatar({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className}>
      <circle cx="24" cy="24" r="24" fill="#F3CDD6" />
      <circle cx="24" cy="19" r="8" fill="#7A1E35" />
      <path d="M9 44c2-8 8-12 15-12s13 4 15 12a24 24 0 0 1-30 0z" fill="#7A1E35" />
    </svg>
  );
}

function Office({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className}>
      <rect x="10" y="8" width="20" height="34" rx="2" fill="currentColor" />
      <rect x="30" y="18" width="10" height="24" rx="2" fill="currentColor" opacity="0.55" />
      {[13, 19, 25, 31].map((y) =>
        [14, 22].map((x) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="4" height="3" rx="0.6" fill="#fff" />
        )),
      )}
    </svg>
  );
}

/* ------------------------------------------------- 01 経歴から案件をつくる */

export function VisualCreate() {
  return (
    <Frame>
      <div className="grid gap-3">
        {/* あなたの経歴 */}
        <div className="rounded-2xl bg-white p-4 shadow-[0_12px_30px_-18px_rgba(122,30,53,0.5)]">
          <div className="flex items-center gap-2.5">
            <Avatar className="h-10 w-10" />
            <div>
              <p className="text-[10px] font-bold text-ink/50">あなたの経歴・スキル</p>
              <p className="text-sm font-black text-ink">セキュリティ人材</p>
            </div>
          </div>
          <div className="mt-3 space-y-1.5">
            {["経歴", "得意な領域", "希望の働き方"].map((t, i) => (
              <div key={t} className="flex items-center gap-2">
                <span className="w-16 shrink-0 text-[10px] font-bold text-ink/50">{t}</span>
                <span
                  className="h-2 rounded-full bg-brand-100"
                  style={{ width: `${[85, 65, 50][i]}%` }}
                />
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-1">
            {["診断", "認証", "クラウド"].map((t) => (
              <span key={t} className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-500">
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* セキュプロが提案 */}
        <div className="flex translate-y-2 items-center justify-center gap-2 opacity-0 transition duration-700 [transition-delay:500ms] group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
          <SecuproMark className="h-10 w-10 shadow-[0_8px_20px_-10px_rgba(122,30,53,0.6)]" />
          <span className="rounded-full bg-[linear-gradient(135deg,#E0577D,#7A1E35)] px-3 py-1 text-[11px] font-bold text-white shadow-[0_0_18px_-4px_rgba(224,87,125,0.8)]">
            企業へ提案
          </span>
          <svg viewBox="0 0 40 16" className="h-4 w-10 rotate-90 text-[#F28BA6]">
            <line x1="2" y1="8" x2="30" y2="8" stroke="currentColor" strokeWidth="2.4" strokeDasharray="5 4" className="animate-dash-flow" />
            <path d="M28 2l10 6-10 6z" fill="currentColor" />
          </svg>
        </div>

        {/* 企業に新しい案件 */}
        <div className="relative translate-y-4 scale-95 rounded-2xl bg-white p-4 opacity-0 shadow-[0_12px_30px_-18px_rgba(122,30,53,0.5)] transition duration-700 [transition-delay:850ms] group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100">
          <span className="absolute -right-2 -top-2 animate-float-y rounded-full bg-[linear-gradient(135deg,#A83B57,#7A1E35)] px-2.5 py-1 text-[10px] font-black text-white shadow">
            NEW
          </span>
          <div className="flex items-center gap-2.5 text-brand-400">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50">
              <Office className="h-7 w-7" />
            </span>
            <div>
              <p className="text-[10px] font-bold text-ink/50">企業</p>
              <p className="text-sm font-black text-ink">あなたのための案件</p>
            </div>
          </div>
          <div className="mt-3 rounded-xl border border-dashed border-brand-200 bg-brand-50/50 p-3">
            <p className="text-[11px] font-bold text-brand-500">あなたの強みを活かせる仕事</p>
            <div className="mt-2 space-y-1.5">
              <span className="block h-2 w-[90%] rounded-full bg-brand-100" />
              <span className="block h-2 w-[70%] rounded-full bg-brand-100" />
            </div>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ------------------------------------------- 02 ほかでは出会えない案件 */

export function VisualDefense() {
  const cases = [
    { t: "セキュリティ規程づくり", tag: "規程", icon: "doc" },
    { t: "内部監査・外部監査の対応", tag: "監査", icon: "check" },
    { t: "取引先チェックシートの回答", tag: "取引先対応", icon: "list" },
  ] as const;
  return (
    <Frame>
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-white ring-1 ring-white/15">
          <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
            <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" fill="currentColor" />
          </svg>
          守りの実務の案件
        </span>
        <span className="text-[10px] font-bold text-white/45">案件のイメージ</span>
      </div>
      <ul className="space-y-2.5">
        {cases.map((c, i) => (
          <li
            key={c.t}
            style={{ transitionDelay: `${300 + i * 180}ms` }}
            className={cn(
              "flex translate-x-8 items-center gap-3 rounded-2xl bg-white p-3 opacity-0 shadow-[0_10px_26px_-18px_rgba(122,30,53,0.55)] transition duration-700 hover:shadow-[0_16px_30px_-14px_rgba(224,87,125,0.6)] sm:p-4 group-data-[visible=true]/reveal:translate-x-0 group-data-[visible=true]/reveal:opacity-100",
              i === 1 && "sm:ml-6",
              i === 2 && "sm:ml-12",
            )}
          >
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#A83B57,#7A1E35)] text-white">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                {c.icon === "doc" ? (
                  <>
                    <path d="M7 3h7l4 4v14H7z" />
                    <path d="M14 3v4h4M10 12h5M10 16h5" />
                  </>
                ) : c.icon === "check" ? (
                  <>
                    <circle cx="11" cy="11" r="6.5" />
                    <path d="M16 16l4.5 4.5M8.5 11l2 2 3.5-4" />
                  </>
                ) : (
                  <>
                    <rect x="4" y="3" width="16" height="18" rx="2" />
                    <path d="M8 8l1.5 1.5L12 7M8 14l1.5 1.5L12 13M14 8.5h3M14 14.5h3" />
                  </>
                )}
              </svg>
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-black text-ink">{c.t}</p>
              <div className="mt-1.5 flex gap-1.5">
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-500">
                  {c.tag}
                </span>
                <span className="h-4 w-16 rounded-full bg-[#F4EEF0]" />
              </div>
            </div>
            <svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-brand-300">
              <path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* --------------------------------------------- 03 本業があっても受けられる */

export function VisualSideJob() {
  const days = ["月", "火", "水", "木", "金", "土", "日"];
  return (
    <Frame>
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm font-black text-white">ある週の過ごし方</span>
        <span className="text-[10px] font-bold text-white/45">イメージ</span>
      </div>
      <div className="rounded-2xl bg-white p-4 shadow-[0_12px_30px_-18px_rgba(122,30,53,0.5)] sm:p-5">
        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {days.map((d, i) => (
            <div key={d} className="flex flex-col items-center gap-1.5">
              <span className={cn("text-[11px] font-bold", i >= 5 ? "text-brand-400" : "text-ink/55")}>
                {d}
              </span>
              <div className="flex h-36 w-full flex-col gap-1 rounded-lg bg-[#FAF6F7] p-1">
                {i < 5 ? (
                  <span
                    style={{ transitionDelay: `${300 + i * 90}ms` }}
                    className="grid flex-[3] origin-bottom scale-y-0 place-items-center rounded-md bg-[#ECE6E8] text-[9px] font-bold text-ink/45 transition-transform duration-700 [writing-mode:vertical-rl] group-data-[visible=true]/reveal:scale-y-100"
                  >
                    本業
                  </span>
                ) : (
                  <span className="flex-[3]" />
                )}
                {i === 1 || i === 3 ? (
                  <span
                    style={{ transitionDelay: `${900 + i * 120}ms` }}
                    className="grid flex-1 scale-0 place-items-center rounded-md bg-brand-400 text-[9px] font-bold text-white transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-data-[visible=true]/reveal:scale-100"
                  >
                    1h
                  </span>
                ) : i === 5 ? (
                  <span className="grid flex-[2] scale-0 place-items-center rounded-md bg-[linear-gradient(180deg,#A83B57,#7A1E35)] text-[9px] font-bold text-white transition-transform delay-[1400ms] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] [writing-mode:vertical-rl] group-data-[visible=true]/reveal:scale-100">
                    案件
                  </span>
                ) : (
                  <span className="flex-1" />
                )}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-bold">
          <span className="inline-flex items-center gap-1.5 text-ink/60">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#ECE6E8]" />
            本業
          </span>
          <span className="inline-flex items-center gap-1.5 text-ink/60">
            <span className="h-2.5 w-2.5 rounded-sm bg-brand-400" />
            スポット相談
          </span>
          <span className="inline-flex items-center gap-1.5 text-ink/60">
            <span className="h-2.5 w-2.5 rounded-sm bg-brand-500" />
            セキュプロの案件
          </span>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {[
          { big: "1時間", small: "のスポット相談" },
          { big: "月20時間", small: "から受けられる案件" },
        ].map((c) => (
          <div key={c.big} className="rounded-2xl border border-white/10 bg-white/[0.06] px-3 py-3 text-center backdrop-blur">
            <p className="bg-[linear-gradient(100deg,#FFFFFF,#F28BA6)] bg-clip-text text-xl font-black text-transparent sm:text-2xl">{c.big}</p>
            <p className="mt-0.5 text-[11px] font-bold text-white/60">{c.small}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}
