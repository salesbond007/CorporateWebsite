import { SecuproMark } from "./SecuproMark";

/*
 * セキュリティ人材LP「セキュプロコミュニティ」。
 * ワインレッドの大きなパネルの中に、説明・内容(例)・参加ボタンと、人がつながるイラストを置く。
 */

type ActivityIcon = "cheers" | "chat" | "compass";

function ActivityGlyph({ name }: { name: ActivityIcon }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      {name === "cheers" ? (
        <g {...p}>
          <path d="M5 4h5l-.5 6a2 2 0 0 1-4 0zM14 4h5l-.5 6a2 2 0 0 1-4 0z" />
          <path d="M7.5 12v7M16.5 12v7M5.5 19h4M14.5 19h4" />
        </g>
      ) : name === "chat" ? (
        <g {...p}>
          <path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
          <path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-3" />
        </g>
      ) : (
        <g {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" />
        </g>
      )}
    </svg>
  );
}

/** 人がつながるイラスト(中央にセキュプロ、まわりにメンバー) */
function CommunityIllust() {
  const people = [
    { x: 60, y: 70, r: 26, c: "#F3CDD6" },
    { x: 250, y: 52, r: 22, c: "#FBEAEE" },
    { x: 290, y: 190, r: 28, c: "#F3CDD6" },
    { x: 180, y: 280, r: 22, c: "#E4A0B0" },
    { x: 40, y: 220, r: 24, c: "#FBEAEE" },
  ];
  const lines: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
    [0, 2],
    [1, 4],
  ];
  return (
    <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[16rem] sm:max-w-[22rem]">
      <svg viewBox="0 0 330 330" className="absolute inset-0 h-full w-full">
        <circle cx="165" cy="165" r="150" fill="none" stroke="#fff" strokeOpacity="0.15" strokeDasharray="3 8" />
        {lines.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={people[a].x}
            y1={people[a].y}
            x2={people[b].x}
            y2={people[b].y}
            stroke="#fff"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
        ))}
        {people.map((p) => (
          <line key={`c-${p.x}`} x1="165" y1="165" x2={p.x} y2={p.y} stroke="#fff" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 5" className="animate-dash-flow" />
        ))}
        {people.map((p, i) => (
          <g key={i} className="animate-float-y" style={{ animationDelay: `${-i * 0.6}s`, transformBox: "fill-box" }}>
            <circle cx={p.x} cy={p.y} r={p.r} fill={p.c} />
            <circle cx={p.x} cy={p.y - p.r * 0.22} r={p.r * 0.3} fill="#7A1E35" />
            <path
              d={`M${p.x - p.r * 0.55} ${p.y + p.r * 0.6} a${p.r * 0.55} ${p.r * 0.5} 0 0 1 ${p.r * 1.1} 0z`}
              fill="#7A1E35"
            />
          </g>
        ))}
      </svg>
      {/* 中央のロゴ */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/40" />
        <SecuproMark ring className="relative h-20 w-20 shadow-[0_14px_30px_-10px_rgba(0,0,0,0.45)]" />
      </div>
      {/* 吹き出し */}
      <span className="absolute left-[30%] top-0 animate-float-y bg-white px-3 py-1.5 text-[11px] font-bold text-brand-500 shadow-lg [animation-delay:-1s]">
        独立したいんです
      </span>
      <span className="absolute bottom-[14%] right-0 animate-float-y bg-white px-3 py-1.5 text-[11px] font-bold text-brand-500 shadow-lg">
        この案件、一緒にどう？
      </span>
    </div>
  );
}

export function TalentCommunity({ joinHref }: { joinHref: string }) {
  const activities: { icon: ActivityIcon; label: string }[] = [
    { icon: "cheers", label: "交流会" },
    { icon: "chat", label: "情報交換会" },
    { icon: "compass", label: "独立の相談" },
  ];
  return (
    <div className="bg-[linear-gradient(140deg,#F28BA6,rgba(242,139,166,0.1)_35%,rgba(255,255,255,0.05)_65%,#A83B57)] p-px shadow-[0_50px_100px_-40px_rgba(74,16,32,0.9)]">
    <div className="relative isolate overflow-hidden bg-[#0E0407] px-6 py-12 text-white sm:px-10 md:px-14 md:py-16">
      {/* 飾り */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-96 w-96 animate-blob rounded-full bg-[#C2416A] opacity-45 blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 -left-20 -z-10 h-96 w-96 animate-blob rounded-full bg-[#7A1E35] opacity-70 blur-[110px] [animation-delay:-8s]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />

      <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-1.5 bg-[linear-gradient(135deg,#FFD3DE,#F28BA6)] px-4 py-1.5 text-sm font-black text-[#4A1020] shadow-[0_0_24px_-4px_rgba(242,139,166,0.8)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path d="M12 2l2.4 6.6L21 9.5l-5.2 4.3 1.7 6.7L12 16.8l-5.5 3.7 1.7-6.7L3 9.5l6.6-.9z" fill="currentColor" />
            </svg>
            参加無料
          </p>
          <p className="mt-6 text-[11px] tracking-[0.22em] text-[#F28BA6] [font-family:var(--font-lp-mono),ui-monospace,monospace]">
            [04] ── COMMUNITY
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,4vw,2.75rem)] font-black leading-[1.3] tracking-[0.02em]">
            セキュプロ
            <br className="sm:hidden" />
            コミュニティ
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[2] text-white/70 md:text-base lg:mx-0 [word-break:auto-phrase]">
            フリーランスの方や、これから独立したい方が集まるセキュリティ人材のコミュニティです。交流会や情報交換会なども行っています。
          </p>
          <div className="mx-auto mt-6 max-w-xl text-left lg:mx-0">
            <p className="text-[11px] font-bold tracking-[0.15em] text-white/50">こんな方におすすめ</p>
            <ul className="mt-3 space-y-2">
              {["フリーランスの方", "これから独立したい方", "セキュリティ人材として収入を上げたい方"].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-3 border border-white/10 bg-white/[0.05] px-4 py-3 text-[15px] font-black backdrop-blur transition duration-300 hover:translate-x-1 hover:border-[#F28BA6]/50"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#F28BA6,#A83B57)]">
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M5 12.5l4.5 4.5L19 7.5" />
                    </svg>
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-5 inline-flex items-center gap-2 bg-white/[0.06] px-4 py-2 text-[15px] font-black ring-1 ring-white/15 backdrop-blur">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(135deg,#F28BA6,#A83B57)] text-white">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 11l4-4 3 1 2-1.5L17 7l4 4" />
                <path d="M7 7l-1 6 5 5c.8.8 2 .8 2.6 0l4.4-4.4c.7-.7.7-1.8 0-2.5L14 8" />
              </svg>
            </span>
            リアルでのマッチングの場も
          </p>

          <div className="mt-8">
            <p className="text-[11px] font-bold tracking-[0.15em] text-white/50">内容（例）</p>
            <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
              {activities.map((a) => (
                <li
                  key={a.label}
                  className="flex flex-col items-center gap-2 border border-white/10 bg-white/[0.05] px-2 py-4 text-[#F7A9BD] backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-[#F28BA6]/50 hover:bg-white/[0.08] sm:flex-row sm:justify-center sm:px-3"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F28BA6]/15">
                    <ActivityGlyph name={a.icon} />
                  </span>
                  <span className="text-[13px] font-black text-white sm:text-sm">{a.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={joinHref}
            className="group relative mt-9 inline-flex overflow-hidden w-full items-center justify-center gap-2 whitespace-nowrap bg-[linear-gradient(135deg,#E0577D,#A83B57_55%,#7A1E35)] px-5 py-4 text-[15px] font-black text-white shadow-[0_0_34px_-6px_rgba(224,87,125,0.85)] ring-1 ring-white/20 transition hover:-translate-y-0.5 hover:shadow-[0_0_44px_-4px_rgba(224,87,125,1)] sm:px-8 sm:text-base sm:w-auto"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-sheen bg-white/25" />
            コミュニティに参加する（無料）
            <span
              aria-hidden="true"
              className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-sm text-white transition-transform group-hover:translate-x-0.5"
            >
              →
            </span>
          </a>
        </div>

        <CommunityIllust />
      </div>
    </div>
    </div>
  );
}
