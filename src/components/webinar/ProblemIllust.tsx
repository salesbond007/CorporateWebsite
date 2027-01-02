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

function MiniPerson({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle cx={0} cy={-26} r={7} fill={color} />
      <path d="M-11 0 C-11 -12 -7 -17 0 -17 C7 -17 11 -12 11 0 Z" fill={color} />
    </g>
  );
}

const FLOOR = 190;

export type ProblemKind = "compare" | "cost" | "awareness" | "busy";

export function ProblemIllust({ kind, className }: { kind: ProblemKind; className?: string }) {
  return (
    <svg viewBox="0 0 200 200" aria-hidden="true" className={className}>
      <ellipse cx={100} cy={FLOOR + 2} rx={88} ry={5} fill={LIGHT} />

      {kind === "compare" ? (
        <>
          {/* 展示会で競合と並べて比べられる: 同じ形のブースが並び、来場者が見比べる */}
          {[14, 76, 138].map((bx, n) => (
            <g key={bx} transform={`translate(${bx} 0)`}>
              <rect x={0} y={26} width={48} height={20} fill={n === 1 ? WINE : GRAY} />
              <rect x={10} y={33} width={28} height={6} fill="#FFFFFF" />
              <path d="M3 46 V110 M45 46 V110" stroke={GRAY} strokeWidth={3} />
              <rect x={0} y={88} width={48} height={22} fill={n === 1 ? WINE_SOFT : LIGHT} />
              <MiniPerson x={24} y={88} color={n === 1 ? WINE : GRAY} />
            </g>
          ))}
          <g fill="none" stroke={WINE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
            <path d="M64 12 H74 M67 8 L63 12 L67 16 M71 8 L75 12 L71 16" />
            <path d="M126 12 H136 M129 8 L125 12 L129 16 M133 8 L137 12 L133 16" />
          </g>
          <Person x={72} y={FLOOR} left="down" right="chin" scale={0.56} />
          <Person x={128} y={FLOOR} woman flip left="hip" right="chin" scale={0.56} />
        </>
      ) : null}

      {kind === "cost" ? (
        <>
          {/* Web広告の1件単価が上がる: 上がり続ける矢印 */}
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

      {kind === "awareness" ? (
        <>
          {/* 知名度で負ける: 有名な他社に人が集まり、自社の前には誰もいない */}
          <rect x={104} y={22} width={82} height={54} fill={GRAY} />
          <path d="M145 30 L150 42 L163 43 L153 51 L156 64 L145 57 L134 64 L137 51 L127 43 L140 42 Z" fill="#FFFFFF" />
          <path d="M145 76 V96" stroke={GRAY} strokeWidth={4} />
          {[112, 134, 156, 178].map((mx) => (
            <MiniPerson key={`b${mx}`} x={mx} y={140} color={GRAY} />
          ))}
          {[101, 123, 145, 167, 189].map((mx) => (
            <MiniPerson key={`f${mx}`} x={mx} y={178} color="#8F8F8F" />
          ))}
          <rect x={12} y={14} width={44} height={22} fill="#FFFFFF" stroke={WINE} strokeWidth={2.5} />
          <path d="M34 19 L36 24 L41 24.5 L37 28 L38.5 32 L34 29.5 L29.5 32 L31 28 L27 24.5 L32 24 Z" fill={WINE} />
          <Person x={46} y={FLOOR} left="down" right="head" scale={0.95} />
        </>
      ) : null}

      {kind === "busy" ? (
        <>
          {/* 企画や集客に手が回らない: 終わっていない準備の一覧を前に悩む */}
          <rect x={100} y={26} width={86} height={104} fill="#FFFFFF" stroke={GRAY} strokeWidth={3} />
          <rect x={126} y={19} width={34} height={14} fill={WINE} />
          {[50, 76, 102].map((ly) => (
            <g key={ly}>
              <rect x={112} y={ly} width={13} height={13} fill="none" stroke={WINE} strokeWidth={2.5} />
              <rect x={134} y={ly + 3} width={ly === 76 ? 30 : 40} height={7} fill={LIGHT} />
            </g>
          ))}
          <path d="M143 130 V190" stroke={GRAY} strokeWidth={4} />
          {/* 時計 */}
          <circle cx={168} cy={154} r={17} fill="#FFFFFF" stroke={WINE} strokeWidth={3} />
          <path d="M168 144 V154 L176 158" fill="none" stroke={WINE} strokeWidth={2.5} strokeLinecap="round" />
          <g stroke={GRAY} strokeWidth={2.5} strokeLinecap="round">
            <path d="M58 26 v-9 M43 30 l-6 -7 M73 30 l6 -7" />
          </g>
          <Person x={58} y={FLOOR} woman left="head" right="head" />
        </>
      ) : null}
    </svg>
  );
}
