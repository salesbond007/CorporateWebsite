/*
 * サービス概要のイラスト。オンライン会議の画面(登壇者・参加者・操作バー)を正面から描き、
 * 左に運営(BOND)、右に御社へ届けるリストを置く。
 * スマホでは文字のラベルを隠し、番号と下の一覧で説明する。人物は顔のパーツを描かない。
 */

const WINE = "#7A1E35";
const WINE_TINT = "#F6ECEF";
const WINE_SOFT = "#C98C9C";
const INK = "#2B2B2B";
const GRAY = "#BDBDBD";
const LIGHT = "#EFEFEF";
const SKIN = "#F4D7C6";

/** 胸から上の人物 */
function Bust({ x, y, s = 1, body = WINE, woman = false }: { x: number; y: number; s?: number; body?: string; woman?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {woman ? <path d="M-17 -40 C-19 -14 -14 -4 -8 0 L8 0 C14 -4 19 -14 17 -40 Z" fill={INK} /> : null}
      <path d="M-34 30 C-34 6 -22 -2 0 -2 C22 -2 34 6 34 30 Z" fill={body} />
      <path d="M-8 -2 L0 12 L8 -2 Z" fill="#FFFFFF" />
      <rect x={-5} y={-12} width={10} height={12} fill={SKIN} />
      <circle cx={0} cy={-26} r={16} fill={SKIN} />
      <path d="M-16.5 -25 C-18 -48 18 -48 16.5 -28 C10 -35 -4 -38 -16.5 -25 Z" fill={INK} />
    </g>
  );
}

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

/** 番号つきのラベル(PCのみ) */
function Label({ x, y, title, text, strong = false, anchor = "middle" }: { x: number; y: number; title: string; text: string; strong?: boolean; anchor?: "start" | "middle" | "end" }) {
  return (
    <g className="max-md:hidden">
      <text x={x} y={y} textAnchor={anchor} fontSize={15} fontWeight={700} fill={strong ? WINE : "#666666"}>
        {title}
      </text>
      <text x={x} y={y + 24} textAnchor={anchor} fontSize={18} fontWeight={900} fill={INK}>
        {text}
      </text>
    </g>
  );
}

const flow = "wb-scene-flow";

export function OverviewScene({ className }: { className?: string }) {
  // 参加者のタイル(2列 x 3段)
  const tiles: [number, number, boolean, boolean][] = [
    [612, 118, true, false],
    [702, 118, false, true],
    [612, 214, false, true],
    [702, 214, true, false],
    [612, 310, true, true],
    [702, 310, false, false],
  ];

  return (
    <svg viewBox="0 0 1000 560" role="img" aria-labelledby="wb-scene-title wb-scene-desc" className={className}>
      <title id="wb-scene-title">BONDオンラインカンファレンスの役割分担</title>
      <desc id="wb-scene-desc">
        業界の第一人者や大手企業と、御社が登壇します。集客と配信はBOND（運営）が行います。課題を持つ企業が参加し、見込み客の情報を御社にお届けします。
      </desc>
      <style>{`
        .wb-scene-flow{animation:wb-scene 1.4s linear infinite}
        @keyframes wb-scene{to{stroke-dashoffset:-26}}
        .wb-scene-live{animation:wb-live 1.6s ease-in-out infinite}
        @keyframes wb-live{50%{opacity:.25}}
        @media (prefers-reduced-motion: reduce){.wb-scene-flow,.wb-scene-live{animation:none}}
      `}</style>

      {/* ===== 中央: オンライン会議の画面 ===== */}
      <rect x={196} y={52} width={608} height={432} fill="#000" opacity={0.06} transform="translate(8 10)" />
      <rect x={196} y={52} width={608} height={432} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
      {/* タイトルバー */}
      <rect x={196} y={52} width={608} height={40} fill={INK} />
      <circle cx={218} cy={72} r={5} fill="#FFFFFF" opacity={0.5} />
      <circle cx={236} cy={72} r={5} fill="#FFFFFF" opacity={0.5} />
      <circle cx={254} cy={72} r={5} fill="#FFFFFF" opacity={0.5} />
      <text x={500} y={78} textAnchor="middle" fontSize={16} fontWeight={700} fill="#FFFFFF">
        オンラインカンファレンス
      </text>
      <rect x={720} y={62} width={66} height={22} fill={WINE} />
      <circle cx={731} cy={73} r={4.5} fill="#FFFFFF" className="wb-scene-live" />
      <text x={761} y={78} textAnchor="middle" fontSize={13} fontWeight={900} fill="#FFFFFF">
        配信中
      </text>

      {/* 登壇者とスライド */}
      <rect x={212} y={106} width={384} height={288} fill={WINE_TINT} />
      <rect x={232} y={126} width={344} height={150} fill="#FFFFFF" />
      <rect x={252} y={146} width={170} height={16} fill={WINE} />
      <rect x={252} y={176} width={290} height={10} fill={LIGHT} />
      <rect x={252} y={196} width={250} height={10} fill={LIGHT} />
      {/* グラフ */}
      <rect x={452} y={222} width={22} height={34} fill={WINE_SOFT} />
      <rect x={482} y={208} width={22} height={48} fill={WINE_SOFT} />
      <rect x={512} y={192} width={22} height={64} fill={WINE} />
      <rect x={252} y={226} width={150} height={10} fill={LIGHT} />
      <rect x={252} y={246} width={120} height={10} fill={LIGHT} />
      <Bust x={310} y={346} s={1.05} body={INK} />
      <Bust x={498} y={346} s={1.05} body={WINE} woman />
      <rect x={222} y={364} width={176} height={24} fill={INK} />
      <text x={310} y={381} textAnchor="middle" fontSize={13} fontWeight={700} fill="#FFFFFF">
        業界の第一人者・大手企業
      </text>
      <rect x={428} y={364} width={140} height={24} fill={WINE} />
      <text x={498} y={381} textAnchor="middle" fontSize={13} fontWeight={700} fill="#FFFFFF">
        御社
      </text>

      {/* 参加者のタイル */}
      {tiles.map(([tx, ty, woman, accent]) => (
        <g key={`${tx}-${ty}`}>
          <rect x={tx} y={ty - 12} width={82} height={88} fill={LIGHT} />
          <clipPath id={`wb-tile-${tx}-${ty}`}>
            <rect x={tx} y={ty - 12} width={82} height={88} />
          </clipPath>
          <g clipPath={`url(#wb-tile-${tx}-${ty})`}>
            <Bust x={tx + 41} y={ty + 52} s={0.72} body={accent ? WINE : WINE_SOFT} woman={woman} />
          </g>
        </g>
      ))}

      {/* 操作バー */}
      <rect x={212} y={406} width={576} height={62} fill="#F7F7F7" />
      {[0, 1, 2, 3].map((k) => (
        <circle key={k} cx={404 + k * 64} cy={437} r={19} fill="#FFFFFF" stroke={GRAY} strokeWidth={2} />
      ))}
      {/* マイク */}
      <path d="M404 427 v10 M398 434 a6 6 0 0 0 12 0 M404 440 v5" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
      <rect x={401} y={426} width={6} height={12} rx={3} fill={INK} />
      {/* カメラ */}
      <rect x={459} y={431} width={16} height={12} fill={INK} />
      <path d="M475 437 l8 -5 v10 Z" fill={INK} />
      {/* チャット */}
      <path d="M522 429 h20 v13 h-12 l-5 5 v-5 h-3 Z" fill={INK} />
      {/* 画面共有 */}
      <rect x={582} y={429} width={20} height={14} fill="none" stroke={INK} strokeWidth={2.4} />
      <path d="M592 439 v-6 m-3.5 3 l3.5 -3.5 l3.5 3.5" stroke={INK} strokeWidth={2.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* ===== 左: 運営(BOND) ===== */}
      <g>
        <path className={flow} d="M156 268 C176 268 178 250 196 250" stroke={WINE} strokeWidth={3} strokeDasharray="7 6" fill="none" />
        {/* 机とPC */}
        <rect x={20} y={330} width={150} height={10} fill={GRAY} />
        <rect x={40} y={262} width={110} height={68} fill={INK} />
        <rect x={46} y={268} width={98} height={56} fill={WINE_SOFT} />
        <text x={95} y={302} textAnchor="middle" fontSize={13} fontWeight={900} fill="#FFFFFF">
          配信中
        </text>
        <Bust x={95} y={240} s={0.85} body={WINE} />
        {/* ヘッドセット */}
        <path d="M80 214 a15 15 0 0 1 30 0" transform="translate(0 -4)" stroke={INK} strokeWidth={3} fill="none" />
        <rect x={77} y={208} width={6} height={10} fill={INK} />
        <rect x={107} y={208} width={6} height={10} fill={INK} />
      </g>

      {/* ===== 右: 御社へ届けるリスト ===== */}
      <g>
        <path className={flow} d="M804 300 C840 300 838 280 866 280" stroke={WINE} strokeWidth={3} strokeDasharray="7 6" fill="none" />
        <rect x={878} y={214} width={92} height={118} fill="#FFFFFF" stroke={GRAY} strokeWidth={2} transform="translate(6 6)" />
        <rect x={872} y={208} width={92} height={118} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />
        <rect x={872} y={208} width={92} height={22} fill={WINE} />
        <text x={918} y={224} textAnchor="middle" fontSize={12} fontWeight={900} fill="#FFFFFF">
          LIST
        </text>
        {[0, 1, 2, 3].map((k) => (
          <g key={k}>
            <path d={`M884 ${248 + k * 20} l4 4 l7 -8`} stroke={WINE} strokeWidth={2.4} fill="none" />
            <rect x={902} y={244 + k * 20} width={50} height={7} fill={LIGHT} />
          </g>
        ))}
      </g>

      {/* 番号 */}
      <Num n={1} x={222} y={110} />
      <Num n={2} x={30} y={196} />
      <Num n={3} x={786} y={110} />
      <Num n={4} x={960} y={200} />

      {/* ラベル(PCのみ) */}
      <Label x={95} y={372} title="② BOND（運営）" text="集客・配信" strong />
      <Label x={918} y={366} title="④ 御社へお届け" text="見込み客の" strong />
      <text x={918} y={412} textAnchor="middle" fontSize={18} fontWeight={900} fill={INK} className="max-md:hidden">
        情報
      </text>
      <Label x={404} y={516} title="① 登壇企業" text="第一人者・大手企業と、御社" />
      <Label x={698} y={516} title="③ 参加者" text="課題を持つ企業" />
    </svg>
  );
}
