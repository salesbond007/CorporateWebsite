/*
 * 「選ばれる3つの理由」の図。
 * 展示会の費用(50万円〜・100万円〜)は目安として載せている。変更時は PayFigure を直す。
 */

const WINE = "#7A1E35";
const WINE_SOFT = "#C98C9C";
const WINE_TINT = "#F6ECEF";
const INK = "#2B2B2B";
const GRAY = "#BDBDBD";
const LIGHT = "#EFEFEF";
const SKIN = "#F4D7C6";

type P = { className?: string };

function Bust({ x, y, s = 1, body, woman = false }: { x: number; y: number; s?: number; body: string; woman?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {woman ? <path d="M-16.5 -28 C-19 -12 -15 -3 -9 0 L9 0 C15 -3 19 -12 16.5 -28 Z" fill={INK} /> : null}
      <path d="M-32 30 C-32 6 -22 -2 0 -2 C22 -2 32 6 32 30 Z" fill={body} />
      <path d="M-8 -2 L0 12 L8 -2 Z" fill="#FFFFFF" />
      <rect x={-5} y={-12} width={10} height={12} fill={SKIN} />
      <circle cx={0} cy={-26} r={16} fill={SKIN} />
      <path d="M-16.5 -25 C-18 -48 18 -48 16.5 -28 C10 -35 -4 -38 -16.5 -25 Z" fill={INK} />
    </g>
  );
}

/** 一般的な展示会(同じジャンルの競合が並ぶ)と、BOND(1ジャンルに1商材)の比較 */
export function CompareFigure({ className }: P) {
  const booth = (x: number, y: number, top: string, name: string, own: boolean) => (
    <g key={`${x}-${y}`}>
      <rect x={x} y={y} width={130} height={74} fill={own ? WINE : "#FFFFFF"} stroke={own ? WINE : GRAY} strokeWidth={2} />
      <text x={x + 65} y={y + 29} textAnchor="middle" fontSize={17} fontWeight={700} fill={own ? "#FFFFFF" : "#666666"}>
        {top}
      </text>
      <text x={x + 65} y={y + 57} textAnchor="middle" fontSize={21} fontWeight={900} fill={own ? "#FFFFFF" : INK}>
        {name}
      </text>
    </g>
  );
  return (
    <svg viewBox="0 0 480 340" role="img" aria-label="一般的な展示会では同じジャンルの競合が並んで比べられる。BONDでは1ジャンル1商材までなので、競合が並ばないことを示す図" className={className}>
      <rect x={0} y={0} width={480} height={152} fill={LIGHT} />
      <text x={20} y={34} fontSize={20} fontWeight={900} fill="#555555">一般的な展示会</text>
      {booth(20, 54, "同じジャンル", "競合A", false)}
      {booth(175, 54, "同じジャンル", "御社", true)}
      {booth(330, 54, "同じジャンル", "競合B", false)}
      {[162.5, 317.5].map((x) => (
        <g key={x}>
          <circle cx={x} cy={91} r={17} fill="#FFFFFF" stroke={INK} strokeWidth={2} />
          <text x={x} y={97} textAnchor="middle" fontSize={15} fontWeight={900} fill={INK}>VS</text>
        </g>
      ))}

      <rect x={0} y={170} width={480} height={170} fill={WINE_TINT} stroke={WINE} strokeWidth={3} />
      <text x={20} y={206} fontSize={20} fontWeight={900} fill={WINE}>BONDオンラインカンファレンス</text>
      {booth(20, 222, "御社のジャンル", "御社だけ", true)}
      {booth(175, 222, "別のジャンル", "他社", false)}
      {booth(330, 222, "別のジャンル", "他社", false)}
      <text x={240} y={324} textAnchor="middle" fontSize={17} fontWeight={900} fill={INK}>1ジャンル1商材まで＝競合が並ばない</text>
    </svg>
  );
}

/** 業界の第一人者・大手企業と同じ舞台に立つ */
export function StageFigure({ className }: P) {
  return (
    <svg viewBox="0 0 480 340" role="img" aria-label="業界の第一人者、御社、大手企業が同じ舞台に登壇し、参加者からの御社への信頼が高まることを示す図" className={className}>
      <rect x={0} y={0} width={480} height={340} fill={WINE_TINT} />
      {/* スポットライト */}
      <path d="M240 0 L158 214 H322 Z" fill="#FFFFFF" opacity={0.85} />
      <path d="M92 0 L36 214 H148 Z M388 0 L332 214 H444 Z" fill="#FFFFFF" opacity={0.5} />
      {/* 登壇者 */}
      <Bust x={92} y={134} s={1.35} body={INK} />
      <Bust x={388} y={134} s={1.35} body={INK} woman />
      <Bust x={240} y={122} s={1.7} body={WINE} />
      {/* 舞台 */}
      <rect x={16} y={174} width={448} height={40} fill={INK} />
      <rect x={172} y={170} width={136} height={48} fill={WINE} />
      <text x={94} y={201} textAnchor="middle" fontSize={19} fontWeight={900} fill="#FFFFFF">業界の第一人者</text>
      <text x={240} y={203} textAnchor="middle" fontSize={24} fontWeight={900} fill="#FFFFFF">御社</text>
      <text x={386} y={201} textAnchor="middle" fontSize={19} fontWeight={900} fill="#FFFFFF">大手企業</text>
      {/* 参加者から見た信頼 */}
      <path d="M240 256 V232 M229 241 L240 230 L251 241" fill="none" stroke={WINE} strokeWidth={5} />
      <text x={240} y={282} textAnchor="middle" fontSize={22} fontWeight={900} fill={WINE}>同じ舞台に立ち、信頼が高まる</text>
      {[40, 90, 140, 190, 240, 290, 340, 390, 440].map((x) => (
        <g key={x} fill={WINE_SOFT}>
          <circle cx={x} cy={310} r={10} />
          <path d={`M${x - 18} 340 C${x - 18} 326 ${x - 10} 322 ${x} 322 C${x + 10} 322 ${x + 18} 326 ${x + 18} 340 Z`} />
        </g>
      ))}
    </svg>
  );
}

/** 人が集まらなかったときの費用。固定費のかかる展示会と、0円のBONDを比べる */
export function PayFigure({ className }: P) {
  const base = 262;
  const bar =
    "origin-bottom scale-y-0 transition-transform duration-700 ease-expo [transform-box:fill-box] group-data-[visible=true]/reveal:scale-y-100";
  const fairs = [
    { x: 42, h: 66, pay: "50万円〜" },
    { x: 174, h: 128, pay: "100万円〜" },
  ];
  return (
    <svg viewBox="0 0 480 360" role="img" aria-label="人が集まらなかった場合の費用の比較。一般的な展示会は固定で50万円から、または100万円からの費用がかかる。BONDは0円" className={className}>
      <text x={240} y={25} textAnchor="middle" fontSize={21} fontWeight={900} fill={INK}>もし、人が集まらなかったら？</text>

      {/* 一般的な展示会 */}
      <rect x={0} y={42} width={304} height={288} fill={LIGHT} />
      <text x={152} y={72} textAnchor="middle" fontSize={19} fontWeight={900} fill="#555555">一般的な展示会</text>
      {fairs.map((f, i) => (
        <g key={f.pay}>
          <rect x={f.x} y={base - f.h} width={88} height={f.h} fill="#9A9A9A" className={bar} style={{ transitionDelay: `${200 + i * 160}ms` }} />
          <text x={f.x + 44} y={base - f.h - 32} textAnchor="middle" fontSize={15} fontWeight={700} fill="#555555">固定</text>
          <text x={f.x + 44} y={base - f.h - 10} textAnchor="middle" fontSize={22} fontWeight={900} fill={INK}>{f.pay}</text>
        </g>
      ))}
      <path d={`M18 ${base} H286`} stroke={INK} strokeWidth={3} />
      <text x={152} y={290} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK}>効果が分からなくても</text>
      <text x={152} y={314} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK}>固定費がかかる</text>

      {/* BOND */}
      <rect x={317.5} y={43.5} width={161} height={285} fill={WINE_TINT} stroke={WINE} strokeWidth={3} />
      <text x={398} y={72} textAnchor="middle" fontSize={19} fontWeight={900} fill={WINE}>BOND</text>
      <text x={398} y={244} textAnchor="middle" fill={WINE} fontWeight={900}>
        <tspan fontSize={92}>0</tspan>
        <tspan fontSize={32}>円</tspan>
      </text>
      <path d={`M334 ${base} H462`} stroke={WINE} strokeWidth={3} />
      <text x={398} y={290} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK}>集まった</text>
      <text x={398} y={314} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK}>有効リード分だけ</text>

      <text x={480} y={352} textAnchor="end" fontSize={14} fontWeight={500} fill="#666666">※展示会の費用は目安です。</text>
    </svg>
  );
}
