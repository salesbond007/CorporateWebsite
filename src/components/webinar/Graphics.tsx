/**
 * AI・セキュリティ商材向けリード獲得LPの図とイラスト。
 * 線の描画は、親の <Reveal>(group/reveal)が画面に入ったときに始まる。
 * 数字の入ったデータは使わず、仕組みを示すイメージ図だけにしている。
 */

const WINE = "#7A1E35";
const GRAY = "#A8A8A8";
const INK = "#1A1A1A";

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

/* ------------------------------------------------------------------ 共催セミナーの仕組み */

function Box({
  x,
  y,
  w,
  h,
  title,
  sub,
  filled = false,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub: string;
  filled?: boolean;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={filled ? WINE : "#FFFFFF"} stroke={filled ? WINE : "#CFCFCF"} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + h / 2 - 4} textAnchor="middle" fontSize="19" fontWeight="900" fill={filled ? "#FFFFFF" : INK}>
        {title}
      </text>
      <text x={x + w / 2} y={y + h / 2 + 20} textAnchor="middle" fontSize="15" fontWeight="700" fill={filled ? "#FFFFFF" : "#666666"}>
        {sub}
      </text>
    </g>
  );
}

function Tag({ x, y, text, strong = false }: { x: number; y: number; text: string; strong?: boolean }) {
  const w = text.length * 15 + 16;
  return (
    <g>
      <rect x={x - w / 2} y={y - 13} width={w} height={26} fill={strong ? WINE : "#FFFFFF"} stroke={WINE} strokeWidth="1.2" />
      <text x={x} y={y + 5} textAnchor="middle" fontSize="14" fontWeight="700" fill={strong ? "#FFFFFF" : WINE}>
        {text}
      </text>
    </g>
  );
}

/** 御社(ご登壇)・弊社(企画・集客・運営)・参加する企業担当者が、共催セミナーでつながり、リストが御社に届く図 */
export function CoHostDiagram({ className }: { className?: string }) {
  const flow =
    "opacity-0 transition-opacity duration-700 group-data-[visible=true]/reveal:opacity-100";
  return (
    <svg viewBox="0 0 440 430" role="img" aria-labelledby="wb-cohost-title wb-cohost-desc" className={className}>
      <title id="wb-cohost-title">共催セミナーの仕組み</title>
      <desc id="wb-cohost-desc">
        御社にご登壇いただき、弊社が企画・集客・運営を担当して共催セミナーを開催します。参加したAI・セキュリティに関心のある企業担当者のリストを、御社にお渡しします。
      </desc>
      <defs>
        <marker id="wb-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 Z" fill={WINE} />
        </marker>
      </defs>
      <style>{`
        .wb-flow{stroke-dasharray:6 6;animation:wb-dash 1.2s linear infinite}
        @keyframes wb-dash{to{stroke-dashoffset:-24}}
        @media (prefers-reduced-motion: reduce){.wb-flow{animation:none}}
      `}</style>

      {/* 矢印 */}
      <g className={flow} style={{ transitionDelay: "500ms" }}>
        {/* 御社 → セミナー(登壇) */}
        <path className="wb-flow" d="M85 104 L85 150 L140 196" fill="none" stroke={WINE} strokeWidth="2" markerEnd="url(#wb-arrow)" />
        {/* 弊社 → セミナー(企画・運営) */}
        <path className="wb-flow" d="M330 104 L330 150 L300 186" fill="none" stroke={WINE} strokeWidth="2" markerEnd="url(#wb-arrow)" />
        {/* 弊社 → 参加者(集客) */}
        <path className="wb-flow" d="M410 104 L410 362 L336 362" fill="none" stroke={WINE} strokeWidth="2" markerEnd="url(#wb-arrow)" />
        {/* 参加者 → セミナー(参加) */}
        <path className="wb-flow" d="M220 318 L220 282" fill="none" stroke={WINE} strokeWidth="2" markerEnd="url(#wb-arrow)" />
      </g>
      <g className={flow} style={{ transitionDelay: "1100ms" }}>
        {/* 参加者 → 御社(リストの納品) */}
        <path className="wb-flow" d="M106 362 L50 362 L50 108" fill="none" stroke={WINE} strokeWidth="3" markerEnd="url(#wb-arrow)" />
      </g>

      {/* 箱 */}
      <Box x={10} y={20} w={150} h={84} title="御社" sub="ご登壇" />
      <Box x={280} y={20} w={150} h={84} title="セールスボンド" sub="企画・集客・運営" filled />
      <Box x={110} y={320} w={220} h={84} title="参加する企業担当者" sub="AI・セキュリティに関心" />

      {/* 共催セミナー(画面) */}
      <g>
        <rect x={142} y={170} width={156} height={96} fill="#FFFFFF" stroke={WINE} strokeWidth="3" />
        <rect x={142} y={170} width={156} height={22} fill={WINE} />
        <circle cx={154} cy={181} r={3.5} fill="#FFFFFF" />
        <circle cx={166} cy={181} r={3.5} fill="#FFFFFF" />
        <text x={220} y={230} textAnchor="middle" fontSize="19" fontWeight="900" fill={WINE}>
          共催セミナー
        </text>
        <text x={220} y={252} textAnchor="middle" fontSize="13" fontWeight="700" fill="#666666">
          オンライン／会場
        </text>
      </g>

      {/* ラベル */}
      <g className={flow} style={{ transitionDelay: "800ms" }}>
        <Tag x={85} y={140} text="登壇" />
        <Tag x={330} y={140} text="運営" />
        <Tag x={410} y={240} text="集客" />
        <Tag x={256} y={300} text="参加" />
      </g>
      <g className={flow} style={{ transitionDelay: "1300ms" }}>
        <Tag x={50} y={250} text="リスト納品" strong />
      </g>
    </svg>
  );
}
