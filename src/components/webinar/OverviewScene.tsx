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

/** 小さなノートPC(画面は奥側、x方向に広がる) */
function Laptop({ x, y, z, w = 0.7 }: { x: number; y: number; z: number; w?: number }) {
  return (
    <g>
      <polygon points={pts([[x, y, z], [x + w, y, z], [x + w, y + 0.45, z], [x, y + 0.45, z]])} fill="#CFCFCF" />
      <polygon points={pts([[x, y, z], [x + w, y, z], [x + w, y, z + 0.5], [x, y, z + 0.5]])} fill={INK} />
      <polygon points={pts([[x + 0.06, y, z + 0.06], [x + w - 0.06, y, z + 0.06], [x + w - 0.06, y, z + 0.44], [x + 0.06, y, z + 0.44]])} fill={WINE_SOFT} />
    </g>
  );
}

/** 自宅や職場から参加する人(机・ノートPC・人) */
function Attendee({ x, y, accent = false }: { x: number; y: number; accent?: boolean }) {
  return (
    <g>
      <Block x={x} y={y} w={1.1} d={0.8} h={0.45} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
      <Laptop x={x + 0.2} y={y + 0.12} z={0.45} />
      <Figure x={x + 0.55} y={y + 1.25} body={accent ? WINE : WINE_SOFT} />
    </g>
  );
}

export function OverviewScene({ className }: { className?: string }) {
  const attendees: [number, number, boolean][] = [
    [7.4, 0.6, true],
    [8.4, 2.6, false],
    [8.4, 4.6, true],
    [6.6, 6.2, false],
    [4.4, 6.2, true],
  ];
  const hub = iso(5.0, 2.2, 1.4);
  const screen = iso(5.0, 2.2, 2.1);
  const desk = iso(1.6, 4.4, 1.2);
  const crowd = iso(8.9, 2.9, 1.2);
  const list = iso(11.5, 5.6, 1.1);

  return (
    <svg viewBox="0 0 1000 600" role="img" aria-labelledby="wb-scene-title wb-scene-desc" className={className}>
      <title id="wb-scene-title">オンラインウェビナーの役割分担</title>
      <desc id="wb-scene-desc">
        御社にオンラインでご登壇いただき、セールスボンドが企画・集客・配信と司会を担当します。AI・セキュリティに関心のある企業担当者が各地から参加し、有効なリードのリストを御社にお渡しします。
      </desc>
      <style>{`
        .wb-scene-flow{animation:wb-scene 1.4s linear infinite}
        @keyframes wb-scene{to{stroke-dashoffset:-26}}
        @media (prefers-reduced-motion: reduce){.wb-scene-flow{animation:none}}
      `}</style>

      {/* 床 */}
      <Block x={0} y={0} w={10} d={8} h={0.25} z={-0.25} top={FLOOR_TOP} left={FLOOR_SIDE_L} right={FLOOR_SIDE_R} />
      {Array.from({ length: 9 }, (_, k) => (
        <polyline key={`gx${k}`} points={pts([[k + 1, 0], [k + 1, 8]])} stroke="#EAEAEA" strokeWidth={1} />
      ))}
      {Array.from({ length: 7 }, (_, k) => (
        <polyline key={`gy${k}`} points={pts([[0, k + 1], [10, k + 1]])} stroke="#EAEAEA" strokeWidth={1} />
      ))}

      {/* 配信の線(中央の画面 → 各参加者) */}
      {attendees.map(([ax, ay]) => {
        const [tx, ty] = iso(ax + 0.55, ay + 0.4, 0.95);
        return (
          <path
            key={`l${ax}-${ay}`}
            d={`M${hub[0].toFixed(1)} ${hub[1].toFixed(1)} L${tx.toFixed(1)} ${ty.toFixed(1)}`}
            stroke={WINE}
            strokeWidth={2}
            strokeDasharray="6 7"
            fill="none"
            className="wb-scene-flow"
          />
        );
      })}

      {/* 中央の大きな画面(ウェビナー配信) */}
      <Block x={3.0} y={2.2} w={4.0} d={1.6} h={0.12} top="#DADADA" left="#C4C4C4" right="#B5B5B5" />
      <polygon points={pts([[3.0, 2.2, 0.12], [7.0, 2.2, 0.12], [7.0, 2.2, 2.9], [3.0, 2.2, 2.9]])} fill={INK} />
      <polygon points={pts([[3.15, 2.2, 0.27], [6.85, 2.2, 0.27], [6.85, 2.2, 2.75], [3.15, 2.2, 2.75]])} fill={WINE_TINT} />
      {/* 画面内: 登壇者(御社)とスライド */}
      <polygon points={pts([[3.4, 2.2, 0.6], [4.9, 2.2, 0.6], [4.9, 2.2, 2.3], [3.4, 2.2, 2.3]])} fill="#FFFFFF" />
      <polygon points={pts([[5.1, 2.2, 1.9], [6.6, 2.2, 1.9], [6.6, 2.2, 2.1], [5.1, 2.2, 2.1]])} fill={WINE} />
      <polygon points={pts([[5.1, 2.2, 1.5], [6.4, 2.2, 1.5], [6.4, 2.2, 1.65], [5.1, 2.2, 1.65]])} fill={WINE_SOFT} />
      <polygon points={pts([[5.1, 2.2, 1.2], [6.2, 2.2, 1.2], [6.2, 2.2, 1.35], [5.1, 2.2, 1.35]])} fill={WINE_SOFT} />
      <polygon points={pts([[5.1, 2.2, 0.9], [5.9, 2.2, 0.9], [5.9, 2.2, 1.05], [5.1, 2.2, 1.05]])} fill={WINE_SOFT} />
      {(() => {
        const [fx, fy] = iso(4.15, 2.2, 0.62);
        return (
          <g transform={`translate(${fx.toFixed(1)} ${fy.toFixed(1)})`}>
            <path d="M-20 0 C-20 -22 20 -22 20 0 Z" fill={INK} />
            <circle cx={0} cy={-32} r={12} fill={SKIN} />
            <path d="M-12.5 -32 C-13 -48 13 -48 12.5 -34 C7 -40 -4 -42 -12.5 -32 Z" fill={INK} />
          </g>
        );
      })()}
      {(() => {
        const [lx, ly] = iso(3.3, 2.2, 2.62);
        return (
          <g transform={`translate(${lx.toFixed(1)} ${ly.toFixed(1)})`}>
            <rect x={0} y={-2} width={46} height={18} fill={WINE} />
            <circle cx={9} cy={7} r={3.5} fill="#FFFFFF" />
            <text x={30} y={12} textAnchor="middle" fontSize={11} fontWeight={900} fill="#FFFFFF">
              LIVE
            </text>
          </g>
        );
      })()}

      {/* 運営(弊社): 配信用の机とモニター */}
      <Block x={0.6} y={3.6} w={2.0} d={1.4} h={0.6} top="#FFFFFF" left={GRAY} right="#A9A9A9" />
      <Laptop x={0.8} y={3.8} z={0.6} w={0.8} />
      <Laptop x={1.7} y={3.8} z={0.6} w={0.8} />
      <Figure x={1.2} y={5.6} body={WINE} size={1.2} />
      <Figure x={2.1} y={5.6} body={WINE} size={1.2} />

      {/* 参加者 */}
      {attendees.map(([ax, ay, a]) => (
        <Attendee key={`a${ax}-${ay}`} x={ax} y={ay} accent={a} />
      ))}

      {/* リスト(御社へ納品) */}
      <g>
        <Block x={11.0} y={5.0} w={1.0} d={1.2} h={0.15} z={0.6} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
        <Block x={11.05} y={5.05} w={1.0} d={1.2} h={0.15} z={0.75} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
        <Block x={11.1} y={5.1} w={1.0} d={1.2} h={0.15} z={0.9} top="#FFFFFF" left="#E2E2E2" right="#D0D0D0" />
        {[0, 1, 2].map((k) => (
          <polygon key={k} points={pts([[11.25, 5.3 + k * 0.32, 1.06], [11.95, 5.3 + k * 0.32, 1.06], [11.95, 5.44 + k * 0.32, 1.06], [11.25, 5.44 + k * 0.32, 1.06]])} fill={k === 0 ? WINE : GRAY} />
        ))}
      </g>
      <path
        d={`M${iso(9.6, 5.4, 0.6).join(" ")} Q${iso(10.4, 5.0, 1.3).join(" ")} ${iso(11.1, 5.7, 1.1).join(" ")}`}
        fill="none"
        stroke={WINE}
        strokeWidth={3}
        strokeDasharray="7 6"
        className="wb-scene-flow"
      />

      {/* 番号 */}
      <Num n={1} x={screen[0] - 70} y={screen[1] - 90} />
      <Num n={2} x={desk[0] - 10} y={desk[1] - 50} />
      <Num n={3} x={crowd[0] + 46} y={crowd[1] - 62} />
      <Num n={4} x={list[0] + 52} y={list[1] - 34} />

      {/* 吹き出し(PCのみ) */}
      <Callout x={30} y={40} w={260} label="① 御社" lines={["オンラインでご登壇"]} to={[screen[0] - 80, screen[1] - 40]} />
      <Callout x={20} y={420} w={250} label="② セールスボンド" lines={["企画・集客・", "配信と当日の司会"]} to={[desk[0] - 20, desk[1] - 10]} strong />
      <Callout x={690} y={40} w={290} label="③ 参加者" lines={["AI・セキュリティに", "関心のある企業担当者"]} to={[crowd[0] + 10, crowd[1] - 20]} />
      <Callout x={700} y={500} w={280} label="④ 御社へ納品" lines={["有効なリードのリスト"]} to={[list[0] + 30, list[1] + 20]} strong />
    </svg>
  );
}
