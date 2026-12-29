/**
 * サービス一覧ページの図。事業ごとに1枚ずつ、仕組みを絵で伝える。
 * スマホで縮んでも読めるよう、文字は viewBox 上で20以上にしている。
 */

const INK = "#1A1A1A";
const WINE = "#7A1E35";
const text = { textAnchor: "middle", dominantBaseline: "central", fontWeight: 900 } as const;

/** コミュニティ: 3つの立場が重なり、真ん中に SecuriTown がある */
export function CommunityFigure({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 500"
      className={className}
      role="img"
      aria-label="セキュリティ人材、セキュリティ企業、課題を持つ企業の3者が、SecuriTownを中心に重なり合う図"
    >
      <g className="[&>circle]:mix-blend-multiply">
        <circle cx="180" cy="170" r="160" fill="#F2B45F" />
        <circle cx="380" cy="170" r="160" fill="#E99AA6" />
        <circle cx="280" cy="336" r="160" fill="#A9CBD3" />
      </g>
      <g fill={INK} fontSize="24" {...text}>
        <text x="122" y="124">セキュリティ</text>
        <text x="122" y="156">人材</text>
        <text x="438" y="124">セキュリティ</text>
        <text x="438" y="156">企業</text>
        <text x="280" y="412">課題を持つ</text>
        <text x="280" y="444">企業</text>
      </g>
      <circle cx="280" cy="226" r="78" fill={WINE} />
      <text x="280" y="226" fill="#fff" fontSize="21" {...text}>
        SecuriTown
      </text>
    </svg>
  );
}

const SHIELD = "M0 -200 L170 -140 V10 C170 110 95 175 0 215 C-95 175 -170 110 -170 10 V-140 Z";

/** セキュリティ対策: 会社を、プロ人材(セキュプロ)とコミュニティ(SecuriTown)の2枚の盾が包む */
export function ShieldFigure({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 500"
      className={className}
      role="img"
      aria-label="企業を、内側のプロ人材と外側のコミュニティの2枚の盾が包んで守る図"
    >
      <path d={SHIELD} transform="translate(280 238) scale(1.13)" fill="#A83B57" />
      <path d={SHIELD} transform="translate(280 246) scale(.77)" fill="#F2B45F" />
      <path d={SHIELD} transform="translate(280 258) scale(.42)" fill="#fff" />
      <text x="280" y="58" fill="#fff" fontSize="25" {...text}>
        コミュニティ
      </text>
      <text x="280" y="140" fill={INK} fontSize="25" {...text}>
        プロ人材
      </text>
      {/* 会社の建物 */}
      <g fill={WINE}>
        <path d="M246 214h40v82h-40zM290 240h26v56h-26z" />
      </g>
      <g fill="#fff">
        <path d="M254 224h9v9h-9zM269 224h9v9h-9zM254 242h9v9h-9zM269 242h9v9h-9zM254 260h9v9h-9zM269 260h9v9h-9zM261 280h10v16h-10zM299 250h8v8h-8zM299 268h8v8h-8z" />
      </g>
    </svg>
  );
}

function Person({ x, y, s = 1, fill }: { x: number; y: number; s?: number; fill: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={fill}>
      <circle cy="-30" r="15" />
      <path d="M-27 26c0-24 10-37 27-37s27 13 27 37z" />
    </g>
  );
}

/** AI/セキュリティ企業向け: 登壇 → 関心のある担当者が参加 → 有効なリードのリスト */
export function WebinarFigure({ className }: { className?: string }) {
  const seats = [0, 1, 2, 3, 4, 5, 6];
  const valid = new Set([1, 2, 4, 6]);
  return (
    <svg
      viewBox="0 0 560 500"
      className={className}
      role="img"
      aria-label="ウェビナーに登壇し、参加した企業担当者の中から、有効なリードだけをリストにして受け取る流れの図"
    >
      {/* 画面と登壇者 */}
      <rect x="20" y="20" width="330" height="214" fill="#16384A" />
      <rect x="36" y="36" width="298" height="182" fill="#fff" />
      <rect x="54" y="56" width="138" height="14" fill="#16384A" />
      <rect x="54" y="82" width="104" height="8" fill="#B9CDD5" />
      <path d="M54 196v-34h24v34zM88 196v-54h24v54zM122 196v-78h24v78z" fill="#A9CBD3" />
      <path d="M122 196v-78h24v78z" fill="#F2B45F" />
      <Person x={256} y={170} s={1.85} fill={WINE} />
      <text x="185" y="264" fill={INK} fontSize="22" {...text}>
        クライアントがご登壇
      </text>

      {/* 参加者。有効なリードだけ色がつく */}
      {seats.map((i) => (
        <Person key={i} x={48 + i * 46} y={374} s={0.8} fill={valid.has(i) ? WINE : "#A3B8C1"} />
      ))}
      <path d="M20 396h330v8H20z" fill="#16384A" />
      <text x="185" y="434" fill={INK} fontSize="22" {...text}>
        関心のある企業担当者が参加
      </text>

      {/* リストへ */}
      <path d="M362 356h26v-190" fill="none" stroke={WINE} strokeWidth="6" />
      <path d="M374 172l14-20 14 20z" fill={WINE} />
      <g transform="translate(410 96)">
        <rect width="134" height="230" fill="#fff" />
        <rect width="134" height="34" fill={WINE} />
        <text x="67" y="18" fill="#fff" fontSize="20" {...text}>
          リスト
        </text>
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={`translate(0 ${60 + i * 44})`}>
            <rect x="14" y="-10" width="22" height="22" fill="#F2B45F" />
            <path d="M19 1l5 5 9-11" fill="none" stroke={INK} strokeWidth="3" />
            <rect x="46" y="-7" width="72" height="7" fill="#16384A" />
            <rect x="46" y="5" width="48" height="6" fill="#B9CDD5" />
          </g>
        ))}
      </g>
      <text x="477" y="356" fill={INK} fontSize="22" {...text}>
        <tspan x="477">有効な</tspan>
        <tspan x="477" dy="29">
          リードを納品
        </tspan>
      </text>
    </svg>
  );
}
