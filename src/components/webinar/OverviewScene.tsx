/*
 * サービス概要のイラスト。斜め上から見た(アイソメトリック)ウェビナー会場に、
 * 「誰が何をするか」を吹き出しで示す。スマホでは吹き出しを隠し、番号と下の一覧で説明する。
 */

const WINE = "#7A1E35";
const WINE_TINT = "#F3E6EA";
const WINE_SOFT = "#C98C9C";
const INK = "#2B2B2B";
const GRAY = "#BDBDBD";
const FLOOR_TOP = "#F4F4F4";
const FLOOR_SIDE_L = "#E4E4E4";
const FLOOR_SIDE_R = "#D6D6D6";
const SKIN = "#F4D7C6";

const S = 46; // 1マスの大きさ
const OX = 470;
const OY = 120;
const C = Math.cos(Math.PI / 6);

/** アイソメトリック座標 → 画面座標 */
function iso(x: number, y: number, z = 0): [number, number] {
  return [OX + (x - y) * C * S, OY + (x + y) * 0.5 * S - z * S];
}
function pts(list: [number, number, number?][]) {
  return list.map(([x, y, z]) => iso(x, y, z ?? 0).map((v) => v.toFixed(1)).join(",")).join(" ");
}

/** 直方体(上面・左面・右面) */
function Block({
  x,
  y,
  w,
  d,
  h,
  z = 0,
  top,
  left,
  right,
}: {
  x: number;
  y: number;
  w: number;
  d: number;
  h: number;
  z?: number;
  top: string;
  left: string;
  right: string;
}) {
  return (
    <g>
      <polygon points={pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={left} />
      <polygon points={pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]])} fill={right} />
      <polygon points={pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])} fill={top} />
    </g>
  );
}

/** 小さな人物(顔のパーツは描かない) */
function Figure({ x, y, z = 0, body, size = 1 }: { x: number; y: number; z?: number; body: string; size?: number }) {
  const [px, py] = iso(x, y, z);
  return (
    <g transform={`translate(${px.toFixed(1)} ${py.toFixed(1)}) scale(${size})`}>
      <ellipse cx={0} cy={0} rx={9} ry={4} fill="#000" opacity={0.08} />
      <path d="M-8 0 L-8 -22 C-8 -30 8 -30 8 -22 L8 0 Z" fill={body} />
      <circle cx={0} cy={-36} r={7} fill={SKIN} />
      <path d="M-7.5 -36 C-8 -46 8 -46 7.5 -37 C4 -41 -3 -42 -7.5 -36 Z" fill={INK} />
    </g>
  );
}

/** 番号の丸 */
function Num({ n, x, y }: { n: number; x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r={17} fill={WINE} stroke="#FFFFFF" strokeWidth={3} />
      <text x={x} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={900} fill="#FFFFFF">
        {n}
      </text>
    </g>
  );
}

/** 吹き出し(枠の上に小見出し、線で対象を指す) */
function Callout({
  x,
  y,
  w,
  label,
  lines,
  to,
  strong = false,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  lines: string[];
  to: [number, number];
  strong?: boolean;
}) {
  const h = 26 + lines.length * 26;
  const lw = label.length * 15 + 20;
  const ax = to[0] < x ? x : to[0] > x + w ? x + w : x + w / 2;
  const ay = to[1] < y ? y : y + h;
  return (
    <g className="max-md:hidden">
      <path d={`M${ax} ${ay} L${to[0]} ${to[1]}`} stroke={WINE} strokeWidth={1.5} fill="none" />
      <circle cx={to[0]} cy={to[1]} r={4} fill={WINE} />
      <rect x={x} y={y} width={w} height={h} fill="#FFFFFF" stroke={WINE} strokeWidth={strong ? 2.5 : 1.5} />
      <rect x={x + w / 2 - lw / 2} y={y - 11} width={lw} height={22} fill={strong ? WINE : "#FFFFFF"} />
      <text x={x + w / 2} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={strong ? "#FFFFFF" : WINE}>
        {label}
      </text>
      {lines.map((t, i) => (
        <text key={t} x={x + w / 2} y={y + 36 + i * 26} textAnchor="middle" fontSize={17} fontWeight={700} fill={INK}>
          {t}
        </text>
      ))}
    </g>
  );
}

export function OverviewScene({ className }: { className?: string }) {
  // 参加者の席
  const seats: [number, number][] = [];
  for (let gx = 0; gx < 4; gx++) for (let gy = 0; gy < 4; gy++) seats.push([5.4 + gx * 1.1, 1.3 + gy * 1.2]);

  const speaker = iso(1.9, 1.6, 0.5);
  const desk = iso(2.6, 6.2, 0.9);
  const crowd = iso(8.4, 1.6, 0.9);
  const list = iso(11.5, 3.6, 1.1);

  return (
    <svg viewBox="0 0 1000 600" role="img" aria-labelledby="wb-scene-title wb-scene-desc" className={className}>
      <title id="wb-scene-title">共催ウェビナーの役割分担</title>
      <desc id="wb-scene-desc">
        御社はご登壇いただき、セールスボンドが企画・集客・当日の運営を担当します。AI・セキュリティに関心のある企業担当者が参加し、有効なリードのリストを御社にお渡しします。
      </desc>

      {/* 床 */}
      <Block x={0} y={0} w={10} d={8} h={0.25} z={-0.25} top={FLOOR_TOP} left={FLOOR_SIDE_L} right={FLOOR_SIDE_R} />
      <polygon points={pts([[0.3, 0.3], [9.7, 0.3], [9.7, 7.7], [0.3, 7.7]])} fill="none" stroke="#E6E6E6" strokeWidth={1} />

      {/* ステージ */}
      <Block x={0.4} y={0.4} w={3.6} d={3.2} h={0.5} top={WINE_TINT} left="#E7D3D9" right="#DCC2CA" />
      {/* スクリーン(奥の壁) */}
      <polygon points={pts([[0.7, 0.45, 0.6], [3.7, 0.45, 0.6], [3.7, 0.45, 2.9], [0.7, 0.45, 2.9]])} fill={WINE} />
      <polygon points={pts([[0.9, 0.45, 2.45], [3.5, 0.45, 2.45], [3.5, 0.45, 2.75], [0.9, 0.45, 2.75]])} fill="#FFFFFF" opacity={0.25} />
      <polygon points={pts([[0.9, 0.45, 1.0], [2.0, 0.45, 1.0], [2.0, 0.45, 2.2], [0.9, 0.45, 2.2]])} fill="#FFFFFF" opacity={0.9} />
      <polygon points={pts([[2.2, 0.45, 1.9], [3.5, 0.45, 1.9], [3.5, 0.45, 2.1], [2.2, 0.45, 2.1]])} fill="#FFFFFF" opacity={0.6} />
      <polygon points={pts([[2.2, 0.45, 1.5], [3.3, 0.45, 1.5], [3.3, 0.45, 1.7], [2.2, 0.45, 1.7]])} fill="#FFFFFF" opacity={0.6} />
      <polygon points={pts([[2.2, 0.45, 1.1], [3.0, 0.45, 1.1], [3.0, 0.45, 1.3], [2.2, 0.45, 1.3]])} fill="#FFFFFF" opacity={0.6} />
      {/* 演台と登壇者 */}
      <Block x={2.7} y={1.9} w={0.6} d={0.5} h={0.7} z={0.5} top="#FFFFFF" left={GRAY} right="#A9A9A9" />
      <Figure x={1.9} y={1.6} z={0.5} body={INK} size={1.3} />

      {/* 参加者の席 */}
      {seats.map(([sx, sy], i) => (
        <g key={`${sx}-${sy}`}>
          <Block x={sx} y={sy} w={0.6} d={0.6} h={0.3} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
          <Figure x={sx + 0.3} y={sy + 0.3} z={0.3} body={i % 3 === 1 ? WINE_SOFT : WINE} />
        </g>
      ))}

      {/* 運営デスク(弊社) */}
      <Block x={1.2} y={5.4} w={2.8} d={1.0} h={0.7} top="#FFFFFF" left={GRAY} right="#A9A9A9" />
      <polygon points={pts([[1.6, 5.6, 0.7], [2.4, 5.6, 0.7], [2.4, 5.6, 1.3], [1.6, 5.6, 1.3]])} fill={INK} />
      <polygon points={pts([[2.8, 5.6, 0.7], [3.6, 5.6, 0.7], [3.6, 5.6, 1.3], [2.8, 5.6, 1.3]])} fill={INK} />
      <polygon points={pts([[1.7, 5.6, 0.8], [2.3, 5.6, 0.8], [2.3, 5.6, 1.2], [1.7, 5.6, 1.2]])} fill={WINE_SOFT} />
      <polygon points={pts([[2.9, 5.6, 0.8], [3.5, 5.6, 0.8], [3.5, 5.6, 1.2], [2.9, 5.6, 1.2]])} fill={WINE_SOFT} />
      <Figure x={2.0} y={6.9} body={WINE} size={1.2} />
      <Figure x={3.2} y={6.9} body={WINE} size={1.2} />

      {/* リスト(御社へ納品) */}
      <g>
        <Block x={11.0} y={3.0} w={1.0} d={1.2} h={0.15} z={0.6} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
        <Block x={11.05} y={3.05} w={1.0} d={1.2} h={0.15} z={0.75} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
        <Block x={11.1} y={3.1} w={1.0} d={1.2} h={0.15} z={0.9} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
        {[0, 1, 2].map((k) => (
          <polygon key={k} points={pts([[11.25, 3.3 + k * 0.32, 1.06], [11.95, 3.3 + k * 0.32, 1.06], [11.95, 3.44 + k * 0.32, 1.06], [11.25, 3.44 + k * 0.32, 1.06]])} fill={k === 0 ? WINE : GRAY} />
        ))}
      </g>
      {/* 会場 → リストの流れ */}
      <path
        d={`M${iso(9.7, 4.6, 0.3).join(" ")} Q${iso(10.6, 4.4, 1.2).join(" ")} ${iso(11.1, 3.9, 1.1).join(" ")}`}
        fill="none"
        stroke={WINE}
        strokeWidth={3}
        strokeDasharray="7 6"
        className="wb-scene-flow"
      />
      <style>{`
        .wb-scene-flow{animation:wb-scene 1.4s linear infinite}
        @keyframes wb-scene{to{stroke-dashoffset:-26}}
        @media (prefers-reduced-motion: reduce){.wb-scene-flow{animation:none}}
      `}</style>

      {/* 番号 */}
      <Num n={1} x={speaker[0] - 30} y={speaker[1] - 78} />
      <Num n={2} x={desk[0] - 6} y={desk[1] - 58} />
      <Num n={3} x={crowd[0]} y={crowd[1] - 66} />
      <Num n={4} x={list[0] + 52} y={list[1] - 34} />

      {/* 吹き出し(PCのみ) */}
      <Callout x={40} y={40} w={250} label="① 御社" lines={["ご登壇いただくだけ"]} to={[speaker[0] - 10, speaker[1] - 60]} />
      <Callout x={20} y={360} w={250} label="② セールスボンド" lines={["企画・集客・", "当日の司会と配信"]} to={[desk[0] - 20, desk[1] - 20]} strong />
      <Callout x={680} y={60} w={300} label="③ 参加者" lines={["AI・セキュリティに", "関心のある企業担当者"]} to={[crowd[0] + 14, crowd[1] - 66]} />
      <Callout x={700} y={490} w={280} label="④ 御社へ納品" lines={["有効なリードのリスト"]} to={[list[0] + 30, list[1] + 20]} strong />
    </svg>
  );
}
