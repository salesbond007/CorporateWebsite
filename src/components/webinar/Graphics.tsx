/**
 * AI・セキュリティ商材向けリード獲得LPの図とイラスト。
 * 線の描画は、親の <Reveal>(group/reveal)が画面に入ったときに始まる。
 * 数字の入ったデータは使わず、仕組みを示すイメージ図だけにしている。
 */

const WINE = "#7A1E35";
const GRAY = "#A8A8A8";
const INK = "#1A1A1A";

/* ------------------------------------------------------------------ 申込 → 対象外を除く → 有効リード */

const PASS = (x: number) => `path('M ${x} 64 L ${x} 116 L 220 292 L 220 392')`;
const OUT = (x: number) => `path('M ${x} 64 L ${x} 116 L 318 206 L 452 222 L 452 262')`;

/** [開始のx座標, 対象外か] */
const dots: [number, boolean][] = [
  [100, false],
  [200, false],
  [300, true],
  [150, false],
  [250, false],
  [340, true],
  [120, false],
  [230, true],
  [310, false],
];

export function LeadFunnel({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 500" role="img" aria-labelledby="wb-funnel-title wb-funnel-desc" className={className}>
      <title id="wb-funnel-title">有効なリードの分だけご請求する仕組み</title>
      <desc id="wb-funnel-desc">
        ウェビナーへの申込から、個人やフリーアドレスなどの対象外を除き、残った有効なリードの分だけをご請求します。
      </desc>
      <style>{`
        .wb-dot{opacity:0;offset-rotate:0deg;animation:wb-move 3.6s linear infinite}
        @keyframes wb-move{0%{offset-distance:0%;opacity:0}8%{opacity:1}86%{opacity:1}100%{offset-distance:100%;opacity:0}}
        @media (prefers-reduced-motion: reduce){.wb-dot{animation:none}}
      `}</style>

      {/* 申込 */}
      <text x="220" y="34" textAnchor="middle" fontSize="24" fontWeight="700" fill={INK}>
        ウェビナーへの申込
      </text>

      {/* じょうご */}
      <path d="M40 112 L400 112 L265 292 L265 340 L175 340 L175 292 Z" fill="#FFFFFF" stroke={WINE} strokeWidth="3" strokeLinejoin="miter" />
      {/* フィルター */}
      <line x1="92" y1="206" x2="348" y2="206" stroke={WINE} strokeWidth="2" strokeDasharray="8 7" />

      {/* 対象外 */}
      <rect x="396" y="168" width="120" height="80" fill="#F2F2F2" stroke={GRAY} strokeWidth="1.5" />
      <text x="456" y="201" textAnchor="middle" fontSize="22" fontWeight="700" fill="#555555">
        対象外
      </text>
      <text x="456" y="230" textAnchor="middle" fontSize="18" fontWeight="700" fill="#666666">
        請求しない
      </text>

      {/* 有効リード */}
      <rect x="80" y="368" width="280" height="104" fill={WINE} />
      <text x="220" y="414" textAnchor="middle" fontSize="32" fontWeight="900" fill="#FFFFFF">
        有効なリード
      </text>
      <text x="220" y="452" textAnchor="middle" fontSize="22" fontWeight="700" fill="#FFFFFF">
        の分だけ、ご請求
      </text>

      {/* 流れる点 */}
      {dots.map(([x, out], i) => (
        <circle
          key={i}
          r="8"
          cx="0"
          cy="0"
          className="wb-dot"
          fill={out ? GRAY : WINE}
          style={{ offsetPath: out ? OUT(x) : PASS(x), animationDelay: `${i * 0.4}s` }}
        />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ 費用のイメージ */

/** 図の寸法。PC用(wide)と、スマホで文字が小さくならないよう幅を詰めた版(compact) */
const COST = {
  wide: { w: 560, h: 340, ox: 70, oy: 280, xEnd: 540, top: 20, fixedY: 170, capX: 380, capY: 100, end: 530, xLabelY: 320, noteY: 320, capLabelX: 455, capAnchor: "middle" as const },
  compact: { w: 360, h: 310, ox: 40, oy: 230, xEnd: 350, top: 20, fixedY: 145, capX: 250, capY: 80, end: 345, xLabelY: 256, noteY: 296, capLabelX: 350, capAnchor: "end" as const },
};

export function CostChart({ className, compact = false }: { className?: string; compact?: boolean }) {
  const c = compact ? COST.compact : COST.wide;
  const id = compact ? "wb-cost-sp" : "wb-cost";
  return (
    <svg viewBox={`0 0 ${c.w} ${c.h}`} role="img" aria-labelledby={`${id}-title ${id}-desc`} className={className}>
      <title id={`${id}-title`}>費用のイメージ</title>
      <desc id={`${id}-desc`}>
        固定費型は成果に関係なく費用がかかりますが、成果報酬型は有効なリードの数に応じて費用が決まり、成果がなければ費用もかかりません。ご請求の上限件数も決められます。
      </desc>

      {/* 軸 */}
      <path d={`M${c.ox} ${c.top} L${c.ox} ${c.oy} L${c.xEnd} ${c.oy}`} fill="none" stroke={INK} strokeWidth="2" />
      <text x={c.ox + 10} y={c.top + 2} fontSize="16" fontWeight="700" fill={INK}>
        費用
      </text>
      <text x={c.xEnd} y={c.xLabelY} textAnchor="end" fontSize="16" fontWeight="700" fill={INK}>
        有効なリードの数
      </text>
      <text x={c.ox - 12} y={c.oy + 6} textAnchor="end" fontSize="16" fill="#666666">
        0
      </text>

      {/* 固定費型 */}
      <path
        d={`M${c.ox} ${c.fixedY} L${c.end} ${c.fixedY}`}
        pathLength={1}
        fill="none"
        stroke={GRAY}
        strokeWidth="3"
        strokeDasharray="1"
        className="[stroke-dashoffset:1] transition-[stroke-dashoffset] duration-[1200ms] ease-out group-data-[visible=true]/reveal:[stroke-dashoffset:0]"
      />

      {/* 成果報酬型(上限あり) */}
      <path
        d={`M${c.ox} ${c.oy} L${c.capX} ${c.capY} L${c.end} ${c.capY}`}
        pathLength={1}
        fill="none"
        stroke={WINE}
        strokeWidth="4"
        strokeDasharray="1"
        className="[stroke-dashoffset:1] transition-[stroke-dashoffset] delay-500 duration-[1600ms] ease-out group-data-[visible=true]/reveal:[stroke-dashoffset:0]"
      />
      <g className="opacity-0 transition-opacity delay-[1800ms] duration-500 group-data-[visible=true]/reveal:opacity-100">
        <line x1={c.capX} y1={c.capY} x2={c.capX} y2={c.oy} stroke={WINE} strokeWidth="1.5" strokeDasharray="5 6" />
        <text x={c.capLabelX} y={c.capY - 16} textAnchor={c.capAnchor} fontSize="16" fontWeight="700" fill={WINE}>
          上限件数を決められる
        </text>
      </g>

      {/* 0なら0 */}
      <circle cx={c.ox} cy={c.oy} r="7" fill={WINE} />
      <text
        x={c.ox - 12}
        y={c.noteY}
        fontSize="16"
        fontWeight="700"
        fill={WINE}
        className="opacity-0 transition-opacity delay-300 duration-500 group-data-[visible=true]/reveal:opacity-100"
      >
        ↑ 成果がなければ、費用もかからない
      </text>
    </svg>
  );
}

/** 費用のイメージの凡例(図の外に置く) */
export function CostLegend() {
  return (
    <ul className="flex flex-wrap gap-x-6 gap-y-2 text-base font-bold">
      <li className="flex items-center gap-2 text-brand-500">
        <span aria-hidden="true" className="h-1 w-8 bg-brand-500" />
        成果報酬型
      </li>
      <li className="flex items-center gap-2 text-ink/60">
        <span aria-hidden="true" className="h-[3px] w-8 bg-[#A8A8A8]" />
        固定費型（成果に関係なくかかる）
      </li>
    </ul>
  );
}

/* ------------------------------------------------------------------ 線のアイコン */

const draw =
  "[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-[1200ms] ease-out group-data-[visible=true]/reveal:[stroke-dashoffset:0]";

function Icon({ paths, className }: { paths: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className ?? "h-14 w-14"}>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          fill="none"
          stroke={WINE}
          strokeWidth="2.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className={draw}
          style={{ transitionDelay: `${i * 180}ms` }}
        />
      ))}
    </svg>
  );
}

/** 理由1: 請求書と、対象外を外す印 */
export const ReasonIcon1 = () => (
  <Icon paths={["M14 6 H42 L50 14 V58 H14 Z", "M22 22 H42", "M22 31 H42", "M22 40 H32", "M36 44 L41 49 L50 38"]} />
);
/** 理由2: 的(関心のある担当者に絞る) */
export const ReasonIcon2 = () => (
  <Icon
    paths={[
      "M32 8 A24 24 0 1 1 31.9 8",
      "M32 18 A14 14 0 1 1 31.9 18",
      "M32 28 A4 4 0 1 1 31.9 28",
      "M32 32 L56 8",
      "M48 8 H56 V16",
    ]}
  />
);
/** 理由3: まとめてお任せ(チェックの付いた一覧) */
export const ReasonIcon3 = () => (
  <Icon
    paths={["M12 10 H52 V58 H12 Z", "M19 22 L23 26 L30 18", "M35 22 H45", "M19 36 L23 40 L30 32", "M35 36 H45", "M19 50 L23 54 L30 46", "M35 50 H45"]}
  />
);

/** テーマ: AI(チップ) */
export const ThemeIconAi = () => (
  <Icon
    className="h-12 w-12"
    paths={["M18 18 H46 V46 H18 Z", "M26 26 H38 V38 H26 Z", "M24 18 V10 M32 18 V10 M40 18 V10", "M24 46 V54 M32 46 V54 M40 46 V54", "M18 24 H10 M18 32 H10 M18 40 H10", "M46 24 H54 M46 32 H54 M46 40 H54"]}
  />
);
/** テーマ: DX(書類が減る・回る) */
export const ThemeIconDx = () => (
  <Icon
    className="h-12 w-12"
    paths={["M10 14 H34 V50 H10 Z", "M16 24 H28 M16 32 H28 M16 40 H24", "M40 22 A14 14 0 0 1 54 36", "M54 36 L58 30 M54 36 L48 32", "M54 46 A14 14 0 0 1 40 54"]}
  />
);
/** テーマ: セキュリティ(ルールを書いた書類と、確認の印) */
export const ThemeIconSec = () => (
  <Icon
    className="h-12 w-12"
    paths={["M14 8 H44 V56 H14 Z", "M21 18 H37 M21 26 H37 M21 34 H31", "M40 40 A9 9 0 1 1 39.9 40", "M36 49 L39 52 L45 45"]}
  />
);
