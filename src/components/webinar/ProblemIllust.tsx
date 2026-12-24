/*
 * 「こんなお悩みはありませんか？」のイラスト。
 * 顔のパーツを描かない(のっぺらぼう)全身の人物と小物で、それぞれの悩みを表す。
 * 色はワイン・グレー・黒・白と肌色のみ。
 */

const WINE = "#7A1E35";
const WINE_SOFT = "#C98C9C";
const INK = "#2B2B2B";
const PANTS = "#3B3B3B";
const SKIN = "#F4D7C6";
const GRAY = "#BDBDBD";
const LIGHT = "#E9E9E9";

type Arm = "down" | "head" | "chin" | "forward" | "up" | "hip";

/** 右腕の経路(肩→ひじ→手)。左腕はxを反転して使う */
const ARM: Record<Arm, [number, number][]> = {
  down: [[19, -118], [25, -96], [24, -74]],
  head: [[19, -118], [36, -136], [15, -152]],
  chin: [[19, -118], [28, -100], [7, -128]],
  forward: [[19, -118], [38, -104], [58, -110]],
  up: [[19, -118], [31, -144], [36, -170]],
  hip: [[19, -118], [33, -100], [20, -82]],
};

function armPath(arm: Arm, side: 1 | -1) {
  const p = ARM[arm].map(([x, y]) => [x * side, y] as const);
  return { d: `M${p[0][0]} ${p[0][1]} L${p[1][0]} ${p[1][1]} L${p[2][0]} ${p[2][1]}`, hand: p[2] };
}

function Person({
  x,
  y,
  flip = false,
  woman = false,
  left = "down",
  right = "down",
  scale = 1,
}: {
  x: number;
  y: number;
  flip?: boolean;
  woman?: boolean;
  left?: Arm;
  right?: Arm;
  scale?: number;
}) {
  const r = armPath(right, 1);
  const l = armPath(left, -1);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* 脚 */}
      {woman ? (
        <>
          <rect x={-9} y={-40} width={6} height={38} fill={SKIN} />
          <rect x={3} y={-40} width={6} height={38} fill={SKIN} />
          <path d="M-18 -68 L-23 -34 L23 -34 L18 -68 Z" fill={PANTS} />
        </>
      ) : (
        <path d="M-17 -68 L-15 -2 L-4 -2 L0 -48 L4 -2 L15 -2 L17 -68 Z" fill={PANTS} />
      )}
      <path d="M-17 -3 h13 v4 h-15 Z M4 -3 h13 l2 4 h-15 Z" fill={INK} />

      {/* 後ろ髪(女性) */}
      {woman ? <path d="M-15 -146 C-17 -126 -15 -116 -9 -112 L9 -112 C15 -116 17 -126 15 -146 Z" fill={INK} /> : null}

      {/* 胴体 */}
      <rect x={-4} y={-131} width={8} height={10} fill={SKIN} />
      <path d="M-20 -123 L20 -123 L18 -66 L-18 -66 Z" fill={WINE} />
      <path d="M-8 -123 L0 -106 L8 -123 Z" fill="#FFFFFF" />
      {woman ? null : <path d="M-2.4 -118 L2.4 -118 L3.6 -90 L0 -84 L-3.6 -90 Z" fill={GRAY} />}

      {/* 頭(顔のパーツは描かない) */}
      <circle cx={0} cy={-143} r={13} fill={SKIN} />
      {woman ? (
        <path d="M-14 -141 C-15 -162 15 -162 14 -141 C9 -150 -2 -153 -14 -141 Z" fill={INK} />
      ) : (
        <path d="M-13.5 -142 C-15 -161 15 -161 13.5 -145 C8 -151 -4 -153 -13.5 -142 Z" fill={INK} />
      )}

      {/* 腕 */}
      <path d={l.d} fill="none" stroke={WINE} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={l.hand[0]} cy={l.hand[1]} r={4.5} fill={SKIN} />
      <path d={r.d} fill="none" stroke={WINE} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={r.hand[0]} cy={r.hand[1]} r={4.5} fill={SKIN} />
    </g>
  );
}

function Chair({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={GRAY} strokeWidth={3} strokeLinecap="round">
      <path d="M-11 -30 L-11 -62" />
      <path d="M-13 -30 L13 -30" strokeWidth={5} />
      <path d="M-10 -30 L-12 0 M10 -30 L12 0" />
    </g>
  );
}

function MiniPerson({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-26} r={7} fill={color} />
      <path d="M-11 0 C-11 -12 -7 -17 0 -17 C7 -17 11 -12 11 0 Z" fill={color} />
    </g>
  );
}

const FLOOR = 190;

export function ProblemIllust({ kind, className }: { kind: 1 | 2 | 3 | 4; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <ellipse cx={100} cy={FLOOR + 2} rx={88} ry={5} fill={LIGHT} />

      {kind === 1 ? (
        <>
          {/* 固定費を払ったが成果が出ない: 下がるグラフ */}
          <g>
            <path d="M118 120 L112 190 M162 120 L168 190" stroke={GRAY} strokeWidth={3} />
            <rect x={100} y={48} width={80} height={72} fill="#FFFFFF" stroke={GRAY} strokeWidth={3} />
            <rect x={112} y={70} width={11} height={40} fill={LIGHT} />
            <rect x={129} y={80} width={11} height={30} fill={LIGHT} />
            <rect x={146} y={90} width={11} height={20} fill={LIGHT} />
            <rect x={163} y={100} width={9} height={10} fill={WINE_SOFT} />
            <path d="M112 62 L135 76 L148 72 L168 96" fill="none" stroke={WINE} strokeWidth={3.5} strokeLinejoin="round" />
            <path d="M160 96 L170 99 L169 88" fill="none" stroke={WINE} strokeWidth={3.5} strokeLinejoin="round" />
          </g>
          {/* 出ていくお金 */}
          <g fill="none" stroke={WINE} strokeWidth={2.5}>
            <circle cx={30} cy={60} r={10} fill="#FFFFFF" />
            <path d="M26 54 L30 60 L34 54 M30 60 V67 M26 61 H34 M26 64 H34" strokeWidth={2} />
          </g>
          <path d="M44 66 q8 -10 16 -2" fill="none" stroke={GRAY} strokeWidth={2.5} strokeDasharray="3 4" />
          <Person x={62} y={FLOOR} left="down" right="head" />
        </>
      ) : null}

      {kind === 2 ? (
        <>
          {/* 広告のクリック単価が上がる: 上がり続ける矢印 */}
          <path d="M96 168 L120 140 L136 150 L176 70" fill="none" stroke={WINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
          <path d="M160 72 L178 66 L182 86" fill="none" stroke={WINE} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" />
          {/* カーソル */}
          <path d="M140 34 L140 60 L147 53 L152 64 L157 62 L152 51 L161 51 Z" fill="#FFFFFF" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
          <g fill="none" stroke={GRAY} strokeWidth={2.5} strokeLinecap="round">
            <path d="M132 32 l-6 -6 M138 24 v-8 M146 28 l6 -6" />
          </g>
          {/* 料金のタグ */}
          <g transform="translate(110 104) rotate(-12)">
            <path d="M0 0 H26 L34 9 L26 18 H0 Z" fill="#FFFFFF" stroke={WINE} strokeWidth={2.5} />
            <path d="M8 4 L13 9 L18 4 M13 9 V15 M9 10 H17" fill="none" stroke={WINE} strokeWidth={2} />
          </g>
          <Person x={56} y={FLOOR} left="head" right="head" />
        </>
      ) : null}

      {kind === 3 ? (
        <>
          {/* 自社セミナーに人が集まらない: スクリーンと空いた椅子 */}
          <rect x={96} y={10} width={96} height={40} fill="#FFFFFF" stroke={GRAY} strokeWidth={3} />
          <rect x={96} y={10} width={96} height={9} fill={WINE} />
          <path d="M106 30 H150 M106 39 H170" stroke={LIGHT} strokeWidth={4} />
          <Chair x={22} y={FLOOR} />
          <Chair x={52} y={FLOOR} />
          <Chair x={82} y={FLOOR} />
          <g fill={GRAY}>
            <circle cx={36} cy={112} r={2.5} />
            <circle cx={46} cy={112} r={2.5} />
            <circle cx={56} cy={112} r={2.5} />
          </g>
          <Person x={160} y={FLOOR} flip woman left="hip" right="forward" scale={0.92} />
        </>
      ) : null}

      {kind === 4 ? (
        <>
          {/* 個人や対象外の人が多い: 虫めがねで選別 */}
          <MiniPerson x={146} y={128} color={WINE} />
          <MiniPerson x={176} y={128} color={GRAY} />
          <MiniPerson x={131} y={170} color={GRAY} />
          <MiniPerson x={161} y={170} color={WINE} />
          <MiniPerson x={190} y={170} color={GRAY} />
          <g stroke={INK} strokeWidth={2.5} strokeLinecap="round">
            <path d="M182 90 l8 8 M190 90 l-8 8" />
            <path d="M137 132 l8 8 M145 132 l-8 8" />
            <path d="M196 132 l-8 8 M188 132 l8 8" />
          </g>
          {/* 虫めがね */}
          <g>
            <path d="M112 78 L122 66" stroke={INK} strokeWidth={6} strokeLinecap="round" />
            <circle cx={132} cy={55} r={14} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
          </g>
          <Person x={52} y={FLOOR} woman left="hip" right="forward" />
        </>
      ) : null}
    </svg>
  );
}
