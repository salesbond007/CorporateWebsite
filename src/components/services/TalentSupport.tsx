import { Reveal } from "@/components/ui/Reveal";
import { SecuproMark } from "./SecuproMark";

/*
 * セキュリティ人材LP
 * - SupportSteps: 副業・フリーランス・独立まで、段階に合わせて案件獲得などを支援する(階段のグラフ)
 * - Ecosystem: セキュリティ人材のコミュニティによる独自の経済圏(つながりの図)
 */

const MONO = "[font-family:var(--font-lp-mono),ui-monospace,monospace]";

function StepIcon({ name }: { name: "side" | "free" | "own" }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
      {name === "side" ? (
        <g {...p}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </g>
      ) : name === "free" ? (
        <g {...p}>
          <rect x="3" y="5" width="18" height="12" />
          <path d="M8 21h8M12 17v4" />
        </g>
      ) : (
        <g {...p}>
          <path d="M4 20V9l8-5 8 5v11z" />
          <path d="M9 20v-6h6v6" />
        </g>
      )}
    </svg>
  );
}

export function SupportSteps() {
  const steps = [
    {
      key: "side",
      icon: "side" as const,
      en: "SIDE JOB",
      title: "副業",
      text: "本業を続けながら。1時間のスポット相談や、月20時間からの案件も。",
      bar: "w-1/3 md:w-full md:h-10",
    },
    {
      key: "free",
      icon: "free" as const,
      en: "FREELANCE",
      title: "フリーランス",
      text: "長期の高単価案件の獲得から、条件・単価の交渉まで。",
      bar: "w-2/3 md:w-full md:h-20",
    },
    {
      key: "own",
      icon: "own" as const,
      en: "INDEPENDENT",
      title: "独立",
      text: "独立のための案件獲得や、独立の相談も。",
      bar: "w-full md:h-[7.5rem]",
    },
  ];
  return (
    <div className="relative">
      {/* 右上へ伸びる矢印(PC) */}
      <svg
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[3rem] hidden h-32 w-full text-brand-300 md:block"
      >
        <path
          id="support-path"
          d="M60 190 C 300 170, 520 120, 940 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="8 8"
          vectorEffect="non-scaling-stroke"
          className="animate-dash-flow"
        />
      </svg>

      <ol className="relative grid gap-4 md:grid-cols-3 md:items-end md:gap-6">
        {steps.map((s, i) => (
          <li key={s.key}>
            <Reveal variant="up" delay={i * 180} className="flex h-full flex-col">
              <div className="relative bg-white p-5 ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-30px_rgba(122,30,53,0.5)] md:p-6">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#F28BA6,#A83B57)] text-white shadow-[0_10px_20px_-10px_rgba(168,59,87,0.9)]">
                    <StepIcon name={s.icon} />
                  </span>
                  <div>
                    <p className={`${MONO} text-[10px] tracking-[0.2em] text-brand-400`}>
                      STEP {i + 1} / {s.en}
                    </p>
                    <h4 className="text-lg font-black text-ink">{s.title}</h4>
                  </div>
                </div>
                <p className="mt-3 text-[14px] leading-[1.85] text-ink/75 [word-break:auto-phrase]">{s.text}</p>
              </div>
              {/* 階段のバー(スマホは横、PCは縦に伸びる) */}
              <div className="mt-2 h-2 md:mt-3 md:h-auto">
                <div
                  className={`${s.bar} h-full origin-left scale-x-0 bg-[linear-gradient(90deg,#F7C6D3,#D2486F)] transition-transform duration-1000 ease-out group-data-[visible=true]/reveal:scale-x-100 md:origin-bottom md:scale-x-100 md:scale-y-0 md:bg-[linear-gradient(180deg,#F28BA6,#F9DDE5)] md:group-data-[visible=true]/reveal:scale-y-100`}
                  style={{ transitionDelay: `${300 + i * 200}ms` }}
                />
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* 階段の下の帯 */}
      <Reveal variant="fade" delay={500} className="mt-4 md:mt-0">
        <p className="flex items-center justify-center gap-2 bg-[linear-gradient(90deg,#7A1E35,#A83B57,#E0577D)] px-4 py-3 text-center text-[14px] font-black text-white md:text-[15px]">
          <SecuproMark ring className="h-7 w-7 shrink-0" />
          どの段階でも、案件獲得をはじめいろいろ支援します
        </p>
      </Reveal>
    </div>
  );
}

/* ------------------------------------------------------------ 経済圏の図 */

export function Ecosystem() {
  const items = [
    { label: "案件紹介", pos: "left-1/2 top-[1%] -translate-x-1/2 -translate-y-1/2", delay: 0 },
    { label: "イベント", pos: "left-[25%] top-[84%] -translate-x-1/2", delay: 150 },
    { label: "横のつながり", pos: "left-[75%] top-[84%] -translate-x-1/2", delay: 300 },
  ];
  const people: [number, number][] = [
    [300, 58],
    [118, 150],
    [482, 150],
    [150, 330],
    [450, 330],
    [300, 380],
  ];
  return (
    <div className="relative mx-auto aspect-[6/4.4] w-full max-w-xl">
      <svg viewBox="0 0 600 440" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="eco-core" cx="0.5" cy="0.4" r="0.6">
            <stop offset="0" stopColor="#FFFFFF" />
            <stop offset="1" stopColor="#FBE4EA" />
          </radialGradient>
        </defs>
        {/* 経済圏の輪 */}
        <circle cx="300" cy="220" r="176" fill="#FDF3F6" />
        <circle cx="300" cy="220" r="176" fill="none" stroke="#F3CDD6" strokeWidth="2" strokeDasharray="4 10">
          <animateTransform attributeName="transform" type="rotate" from="0 300 220" to="360 300 220" dur="60s" repeatCount="indefinite" />
        </circle>
        <circle cx="300" cy="220" r="120" fill="none" stroke="#F3CDD6" strokeWidth="1.5" />

        {/* 人と人、人と中心をつなぐ線 */}
        {people.map(([x, y], i) => (
          <line key={`c${i}`} x1="300" y1="220" x2={x} y2={y} stroke="#E4A0B0" strokeWidth="2" strokeDasharray="5 7" className="animate-dash-flow" />
        ))}
        {people.map(([x, y], i) => {
          const [nx, ny] = people[(i + 1) % people.length];
          return <line key={`p${i}`} x1={x} y1={y} x2={nx} y2={ny} stroke="#F3CDD6" strokeWidth="1.5" />;
        })}

        {/* 輪の上をめぐる光(案件やつながりが回っていく様子) */}
        <path id="eco-orbit" d="M300 100 a120 120 0 1 1 -0.1 0" fill="none" />
        {[0, 1, 2].map((i) => (
          <circle key={i} r="7" fill={["#E0577D", "#A83B57", "#F28BA6"][i]}>
            <animateMotion dur="9s" begin={`${-i * 3}s`} repeatCount="indefinite">
              <mpath href="#eco-orbit" />
            </animateMotion>
          </circle>
        ))}

        {/* 人 */}
        {people.map(([x, y], i) => (
          <g key={`h${i}`} transform={`translate(${x},${y})`}>
            <circle r="24" fill="#FFFFFF" stroke="#F3CDD6" strokeWidth="2" />
            <circle r="24" fill="none" stroke="#F28BA6" strokeWidth="2" opacity="0">
              <animate attributeName="r" values="24;36" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.7;0" dur="3s" begin={`${i * 0.5}s`} repeatCount="indefinite" />
            </circle>
            <circle cy="-5" r="7" fill={i % 2 ? "#A83B57" : "#D07189"} />
            <path d="M-12 14 Q0 0 12 14z" fill={i % 2 ? "#A83B57" : "#D07189"} />
          </g>
        ))}

        {/* 中心 */}
        <circle cx="300" cy="220" r="70" fill="url(#eco-core)" stroke="#E4A0B0" strokeWidth="2" />
      </svg>

      {/* 中心の文字 */}
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center text-center">
        <SecuproMark ring className="h-9 w-9 sm:h-11 sm:w-11" />
        <span className="mt-1 text-[10px] font-black leading-tight text-brand-500 sm:text-[12px]">
          セキュプロ
          <br />
          コミュニティ
        </span>
      </div>

      {/* まわりの札 */}
      {items.map((it) => (
        <Reveal key={it.label} variant="scale" delay={it.delay} className={`absolute ${it.pos}`}>
          <span className="inline-flex animate-float-y items-center gap-1.5 whitespace-nowrap bg-[linear-gradient(135deg,#E0577D,#A83B57)] px-3 py-1.5 text-[12px] font-black text-white shadow-[0_12px_24px_-12px_rgba(168,59,87,0.9)] sm:px-4 sm:py-2 sm:text-sm">
            {it.label}
          </span>
        </Reveal>
      ))}
    </div>
  );
}
