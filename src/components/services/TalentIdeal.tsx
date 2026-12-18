import { Reveal } from "@/components/ui/Reveal";
import { SCRIPT_FONT } from "./TalentSectionTitle";

/*
 * セキュリティ人材LP「時間も報酬も 納得できる働き方を」。
 * 斜めに切ったパネルにイラスト、反対側に番号と「こうしたい」を置き、左右交互に並べる。
 * イラストは顔を描かないフラットなタッチで、オリジナルに描いている。
 */

const SKIN = "#F6D2C4";
const HAIR = "#3A2028";
const NAVY = "#3B3F5E";
const WINE = "#7A1E35";

/* ------------------------------------------------------------ 人物(正面・顔なし) */

function FrontPerson({
  x,
  y,
  pose,
  top = NAVY,
  hair = HAIR,
  long = false,
}: {
  x: number;
  y: number;
  pose: "cheer" | "point";
  top?: string;
  hair?: string;
  long?: boolean;
}) {
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx="0" cy="2" rx="34" ry="6" fill={WINE} opacity="0.1" />
      {/* 脚 */}
      <path d="M-16 -74 h14 l-1 72 h-12z M2 -74 h14 l-1 72 h-12z" fill="#2E3150" />
      <path d="M-18 -3 h16 v5 h-18z M1 -3 h16 v5 h-15z" fill="#1E1F33" />
      {/* 胴体 */}
      <path d="M-28 -128 Q-30 -136 -18 -138 L18 -138 Q30 -136 28 -128 L22 -70 L-22 -70z" fill={top} />
      <path d="M-7 -138 L0 -122 L7 -138z" fill="#F4EEEA" />
      {/* 腕 */}
      <path d="M-26 -130 Q-38 -104 -36 -76 L-28 -76 Q-28 -102 -18 -122z" fill={top} />
      <circle cx="-32" cy="-73" r="6" fill={SKIN} />
      {pose === "cheer" ? (
        <g>
          <path d="M24 -132 Q40 -150 46 -186 L55 -183 Q52 -146 30 -120z" fill={top} />
          <circle cx="51" cy="-190" r="7" fill={SKIN} />
        </g>
      ) : (
        <g>
          <path d="M24 -132 Q48 -134 72 -140 L74 -131 Q50 -122 26 -118z" fill={top} />
          <circle cx="78" cy="-136" r="6.5" fill={SKIN} />
        </g>
      )}
      {/* 頭 */}
      <rect x="-6" y="-146" width="12" height="10" fill={SKIN} />
      <ellipse cx="0" cy="-160" rx="16" ry="18" fill={SKIN} />
      {long ? (
        <path d="M-17 -158 Q-20 -182 0 -182 Q21 -182 18 -156 Q22 -136 24 -126 Q14 -128 12 -150 Q2 -170 -12 -156 Q-14 -138 -22 -126 Q-20 -140 -17 -158z" fill={hair} />
      ) : (
        <path d="M-17 -160 Q-18 -182 0 -181 Q20 -182 17 -160 Q10 -172 -2 -170 Q-12 -170 -17 -160z" fill={hair} />
      )}
    </g>
  );
}

/* ------------------------------------------------------------ 01 副業 */

function SceneSideJob() {
  return (
    <svg viewBox="0 0 600 240" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ideal-bg1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBEEF2" />
          <stop offset="1" stopColor="#F3DCE4" />
        </linearGradient>
      </defs>
      <rect width="600" height="240" fill="url(#ideal-bg1)" />
      {/* 窓(夜) */}
      <rect x="380" y="26" width="150" height="120" fill="#4A1A2B" />
      <rect x="380" y="26" width="150" height="120" fill="none" stroke="#FFFFFF" strokeWidth="6" />
      <path d="M455 26 V146" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M492 52 a16 16 0 1 0 14 26 a12 12 0 1 1 -14 -26z" fill="#F7D9E1" />
      {[
        [400, 48],
        [424, 98],
        [470, 120],
        [430, 60],
      ].map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="2.2" fill="#FBEAEE">
          <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + i * 0.5}s`} repeatCount="indefinite" />
        </circle>
      ))}
      {/* 時計 */}
      <circle cx="320" cy="58" r="20" fill="#FFFFFF" stroke="#E4A0B0" strokeWidth="4" />
      <path d="M320 58 V46 M320 58 L329 63" stroke={WINE} strokeWidth="2.6" strokeLinecap="round" />
      {/* 机 */}
      <rect x="150" y="166" width="300" height="9" fill="#FFFFFF" />
      <rect x="166" y="175" width="7" height="65" fill="#E2D2D8" />
      <rect x="425" y="175" width="7" height="65" fill="#E2D2D8" />
      {/* ノートPC(横から) */}
      <path d="M262 166 L330 166 L330 162 L262 162z" fill="#B9AEB3" />
      <path d="M324 162 L334 162 L318 104 L308 104z" fill="#8F8489" />
      <path d="M300 120 L308 104 L318 104 L262 150z" fill="#F7D3DD" opacity="0.5" />
      {/* マグカップ */}
      <rect x="368" y="148" width="16" height="18" fill={WINE} />
      <path d="M384 152 q8 4 0 10" fill="none" stroke={WINE} strokeWidth="3" />
      {/* カバン(本業) */}
      <rect x="92" y="200" width="46" height="34" fill="#5A1A2C" />
      <path d="M104 200 v-8 h22 v8" fill="none" stroke="#5A1A2C" strokeWidth="4" />
      <rect x="92" y="212" width="46" height="4" fill="#7A1E35" />
      {/* 椅子 */}
      <rect x="168" y="112" width="10" height="70" fill="#C9B9BF" />
      <rect x="168" y="176" width="66" height="9" fill="#D6C8CE" />
      <path d="M200 185 V226 M178 230 h46" stroke="#C9B9BF" strokeWidth="5" strokeLinecap="round" />
      {/* 座って作業する人(横向き) */}
      <path d="M186 180 Q200 186 246 182 L250 194 Q214 198 190 196z" fill="#2E3150" />
      <path d="M244 182 L250 228 L240 228 L234 190z" fill="#2E3150" />
      <path d="M238 226 h18 v6 h-20z" fill="#1E1F33" />
      <path d="M186 182 Q180 140 196 116 Q210 106 226 114 Q238 140 236 182z" fill={WINE} />
      <path d="M218 124 Q240 136 270 150 L266 158 Q236 148 212 136z" fill={WINE} />
      <circle cx="270" cy="154" r="6" fill={SKIN} />
      <rect x="208" y="98" width="12" height="12" fill={SKIN} />
      <ellipse cx="218" cy="86" rx="15" ry="17" fill={SKIN} />
      <path d="M203 88 Q198 66 218 66 Q236 66 234 80 Q222 76 214 82 Q212 96 203 96z" fill={HAIR} />
    </svg>
  );
}

/* ------------------------------------------------------------ 02 独立・収入 */

function SceneIncome() {
  const bars = [46, 74, 106, 142];
  return (
    <svg viewBox="0 0 600 240" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ideal-bg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FDF3F5" />
          <stop offset="1" stopColor="#F5E0E7" />
        </linearGradient>
        <linearGradient id="ideal-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D2486F" />
          <stop offset="1" stopColor="#7A1E35" />
        </linearGradient>
      </defs>
      <rect width="600" height="240" fill="url(#ideal-bg2)" />
      {/* 光 */}
      <circle cx="470" cy="60" r="70" fill="#FFFFFF" opacity="0.55" />
      {/* 棒グラフ */}
      <path d="M300 214 H560" stroke="#D9C4CC" strokeWidth="3" />
      {bars.map((h, i) => (
        <rect key={i} x={318 + i * 58} y={214 - h} width="38" height={h} fill={i === bars.length - 1 ? "url(#ideal-bar)" : "#EBC3CF"}>
          <animate attributeName="height" values={`0;${h}`} dur="1.2s" begin={`${i * 0.15}s`} fill="freeze" />
          <animate attributeName="y" values={`214;${214 - h}`} dur="1.2s" begin={`${i * 0.15}s`} fill="freeze" />
        </rect>
      ))}
      {/* 右上がりの矢印 */}
      <path d="M318 150 C 380 140, 440 100, 520 52" fill="none" stroke={WINE} strokeWidth="5" strokeLinecap="round" />
      <path d="M508 44 L532 44 L522 66z" fill={WINE} />
      {/* コイン */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <ellipse cx="246" cy={212 - i * 9} rx="20" ry="7" fill="#E9B45A" />
          <ellipse cx="246" cy={209 - i * 9} rx="20" ry="7" fill="#F6CF7E" />
        </g>
      ))}
      {/* 喜ぶ人 */}
      <FrontPerson x={150} y={226} pose="cheer" top={NAVY} />
    </svg>
  );
}

/* ------------------------------------------------------------ 03 専門性 */

function SceneExpertise() {
  return (
    <svg viewBox="0 0 600 240" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="ideal-bg3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBEEF2" />
          <stop offset="1" stopColor="#F1D8E1" />
        </linearGradient>
      </defs>
      <rect width="600" height="240" fill="url(#ideal-bg3)" />
      {/* ボード */}
      <rect x="300" y="30" width="236" height="150" fill="#FFFFFF" />
      <rect x="300" y="30" width="236" height="16" fill="#F3CDD6" />
      <path d="M414 180 V226 M388 226 h52" stroke="#C9B9BF" strokeWidth="5" />
      {/* 盾 */}
      <path d="M356 62 l26 9 v20 c0 17 -11 28 -26 34 c-15 -6 -26 -17 -26 -34 v-20z" fill={WINE} />
      <path d="M345 94 l8 8 l15 -17" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      {/* チェックリスト */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="400" y={66 + i * 30} width="14" height="14" fill="#FBEAEE" stroke="#E4A0B0" strokeWidth="2" />
          <path d={`M403 ${73 + i * 30} l4 4 l6 -8`} stroke={WINE} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <rect x="424" y={69 + i * 30} width={[86, 70, 78][i]} height="7" fill="#EBD3DB" />
        </g>
      ))}
      {/* ひらめき */}
      <g transform="translate(206,40)">
        <circle r="18" fill="#FFF3C8" />
        <path d="M-7 4 a10 10 0 1 1 14 0 v6 h-14z" fill="#F6CF7E" />
        <rect x="-6" y="11" width="12" height="5" fill="#B99A5A" />
        <path d="M0 -30 V-24 M24 -18 l-5 4 M-24 -18 l5 4" stroke="#E9B45A" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* 説明する人 */}
      <FrontPerson x={216} y={226} pose="point" top={WINE} long />
    </svg>
  );
}

/* ------------------------------------------------------------ 本体 */

const items = [
  {
    no: "01",
    lead: "本業での経験を活かし、",
    mark: "副業として",
    rest: "セキュリティ案件に携わりたい",
    Scene: SceneSideJob,
  },
  {
    no: "02",
    lead: "フリーランスとして独立し",
    mark: "収入の向上",
    rest: "を実現したい",
    Scene: SceneIncome,
  },
  {
    no: "03",
    lead: "培ってきた知見を活かし",
    mark: "セキュリティの専門性",
    rest: "を発揮したい",
    Scene: SceneExpertise,
  },
];

export function TalentIdeal() {
  return (
    <div className="relative">
      <Reveal variant="up" className="text-center">
        <h2 className="bg-[linear-gradient(100deg,#7A1E35,#B23A5C_55%,#D2667F)] bg-clip-text text-[clamp(1.9rem,5vw,3.1rem)] font-black leading-[1.4] tracking-[0.06em] text-transparent">
          時間も報酬も
          <br />
          納得できる働き方を
        </h2>
      </Reveal>

      <ol className="mt-12 md:mt-16">
        {items.map((it, i) => {
          const right = i % 2 === 1;
          return (
            <li key={it.no} className={i > 0 ? "mt-10 border-t border-dotted border-ink/20 pt-10 md:mt-12 md:pt-12" : ""}>
              <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-10">
                {/* イラスト(斜めに切ったパネル) */}
                <Reveal
                  variant={right ? "right" : "left"}
                  className={`${right ? "lg:order-2" : ""}`}
                >
                  <div
                    className={`aspect-[5/2] overflow-hidden ${
                      right
                        ? "[clip-path:polygon(6%_0,100%_0,100%_100%,0_100%)]"
                        : "[clip-path:polygon(0_0,100%_0,94%_100%,0_100%)]"
                    }`}
                  >
                    <it.Scene />
                  </div>
                </Reveal>

                {/* 文章 */}
                <Reveal variant="up" delay={150} className={`${right ? "lg:order-1 lg:justify-self-end" : ""}`}>
                  <div className={`relative ${right ? "pl-24 md:pl-32" : "pr-24 md:pr-32"}`}>
                    <span
                      aria-hidden="true"
                      className={`${SCRIPT_FONT} pointer-events-none absolute top-1/2 -translate-y-1/2 select-none text-[5rem] leading-none text-ink/15 md:text-[7rem] ${
                        right ? "left-0" : "right-0"
                      }`}
                    >
                      {it.no}
                    </span>
                    <p className="relative text-[clamp(1.05rem,2vw,1.3rem)] font-bold leading-[2] tracking-[0.06em] text-ink [word-break:auto-phrase]">
                      <span className="sr-only">{it.no}. </span>
                      {it.lead}
                      <br />
                      <span className="relative isolate mr-2 inline-block px-4 py-0.5 text-white">
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 -skew-x-12 bg-[linear-gradient(100deg,#7A1E35,#C2416A)]"
                        />
                        {it.mark}
                      </span>
                      <span className="inline-block">{it.rest}</span>
                    </p>
                  </div>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
