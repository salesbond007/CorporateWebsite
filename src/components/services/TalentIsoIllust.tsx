/*
 * セキュリティ人材LP「セキュプロの強み」のアイソメトリック(斜め上から見た立体)イラスト。
 * いただいた参考画像のタッチをもとに、3つの理由それぞれで違う場面をオリジナルに描いている。
 * 01: 経歴カード → 企業へ提案 / 02: 盾と書類の確認 / 03: 昼は本業・夜は案件
 */

type Scene = "create" | "defense" | "sidejob" | "proxy";

const C = Math.cos(Math.PI / 6); // 0.866

/** 立体の座標(x: 右下, y: 左下, z: 上) → 画面上の座標 */
function iso(x: number, y: number, z: number, ox = 200, oy = 200): [number, number] {
  return [ox + (x - y) * C, oy + (x + y) * 0.5 - z];
}
const pts = (p: [number, number][]) => p.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");

/** 直方体(見える3面: 上・左前・右前) */
function Box({
  x,
  y,
  z,
  w,
  d,
  h,
  top,
  left,
  right,
}: {
  x: number;
  y: number;
  z: number;
  w: number;
  d: number;
  h: number;
  top: string;
  left: string;
  right: string;
}) {
  const T = z + h;
  return (
    <g>
      {/* 左前の面(y = y + d) */}
      <polygon
        points={pts([iso(x, y + d, z), iso(x + w, y + d, z), iso(x + w, y + d, T), iso(x, y + d, T)])}
        fill={left}
      />
      {/* 右前の面(x = x + w) */}
      <polygon
        points={pts([iso(x + w, y, z), iso(x + w, y + d, z), iso(x + w, y + d, T), iso(x + w, y, T)])}
        fill={right}
      />
      {/* 上の面 */}
      <polygon points={pts([iso(x, y, T), iso(x + w, y, T), iso(x + w, y + d, T), iso(x, y + d, T)])} fill={top} />
    </g>
  );
}

/**
 * x = 一定 の面(右前を向いた縦の面)に平面の絵を貼るための変換。
 * 中の座標は u: 面の左端からの横方向, v: 面の上端からの下方向。
 */
function faceX(x: number, yLeft: number, zTop: number) {
  const [X, Y] = iso(x, yLeft, zTop);
  return `matrix(${C.toFixed(3)},-0.5,0,1,${X.toFixed(1)},${Y.toFixed(1)})`;
}

/** y = 一定 の面(左前を向いた縦の面)に平面の絵を貼るための変換。u: 左端から右へ, v: 上端から下へ */
function faceY(y: number, xLeft: number, zTop: number) {
  const [X, Y] = iso(xLeft, y, zTop);
  return `matrix(${C.toFixed(3)},0.5,0,1,${X.toFixed(1)},${Y.toFixed(1)})`;
}

/* ------------------------------------------------------------ 人物(平面) */

/** 立って説明する人(白髪・メガネ・スーツ)。腕がゆっくり動く */
function StandingAdvisor({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <ellipse cx="0" cy="118" rx="22" ry="7" fill="#7A1E35" opacity="0.12" />
      <g className="animate-float-y" style={{ animationDuration: "4s" }}>
        {/* 脚 */}
        <path d="M-9 70 L-11 114 L-3 114 L-1 78 L2 78 L4 114 L12 114 L10 70z" fill="#F3CDD6" />
        <path d="M-13 113h11v5h-13zM3 113h11v5H3z" fill="#4A1020" />
        {/* 胴体(ジャケット) */}
        <path d="M-17 30 Q-18 22 -8 20 L8 20 Q18 22 17 30 L14 76 L-14 76z" fill="url(#suit)" />
        <path d="M-5 20 L0 34 L5 20z" fill="#FBEAEE" />
        <path d="M-1.5 24 L1.5 24 L2.5 46 L0 50 L-2.5 46z" fill="#7A1E35" />
        {/* 説明する腕 */}
        <g>
          <animateTransform
            attributeName="transform"
            type="rotate"
            values="-8 14 24; 10 14 24; -8 14 24"
            dur="2.4s"
            repeatCount="indefinite"
          />
          <path d="M12 24 Q26 20 34 4 L40 7 Q32 28 16 36z" fill="url(#suit)" />
          <circle cx="38" cy="4" r="5" fill="#F6D2C4" />
        </g>
        {/* もう一方の腕 */}
        <path d="M-15 26 L-20 58 L-14 60 L-9 32z" fill="#8E2441" />
        <circle cx="-17" cy="61" r="4" fill="#F6D2C4" />
        {/* 頭 */}
        <rect x="-4" y="12" width="8" height="9" fill="#F6D2C4" />
        <ellipse cx="0" cy="4" rx="10" ry="11" fill="#F6D2C4" />
        <path d="M-10 2 Q-10 -10 0 -10 Q11 -10 10 1 Q6 -4 0 -4 Q-6 -4 -10 2z" fill="#E9E4E6" />
        <path d="M-7 10 Q0 16 7 10 L7 13 Q0 19 -7 13z" fill="#E9E4E6" />
        <circle cx="-4" cy="3" r="3" fill="none" stroke="#4A1020" strokeWidth="1.2" />
        <circle cx="4" cy="3" r="3" fill="none" stroke="#4A1020" strokeWidth="1.2" />
      </g>
    </g>
  );
}

/** デスクに座って作業する人(後ろ姿寄り)。頭が少し動く */
function SeatedWorker({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      {/* 椅子 */}
      <ellipse cx="6" cy="92" rx="26" ry="9" fill="#7A1E35" opacity="0.1" />
      <path d="M6 70v18M-12 92l18-4 18 4M6 88l-4 8M6 88l4 8" stroke="#C9B9BF" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M-12 50 L22 46 L24 70 L-10 74z" fill="#E8DDE1" />
      <path d="M16 14 L28 10 L30 52 L20 56z" fill="#D8CBD0" />
      {/* 体 */}
      <path d="M-6 20 Q2 12 14 16 L18 52 L-6 54z" fill="url(#shirt)" />
      {/* 脚 */}
      <path d="M-6 50 L-30 52 L-32 74 L-26 74 L-24 60 L-2 58z" fill="#4A1020" />
      <path d="M-34 73h10v4h-12z" fill="#7A1E35" />
      {/* 腕(キーボードへ) */}
      <path d="M-2 24 Q-14 32 -26 32 L-26 37 Q-10 38 4 30z" fill="#F6D2C4" />
      {/* 頭と髪 */}
      <g className="animate-float-y" style={{ animationDuration: "3.2s" }}>
        <ellipse cx="4" cy="4" rx="9" ry="10" fill="#F6D2C4" />
        <path d="M-6 4 Q-6 -10 6 -9 Q16 -8 15 6 Q16 22 22 28 Q10 30 8 18 Q8 8 2 6 Q-2 8 -6 4z" fill="#8E2441" />
      </g>
    </g>
  );
}

/* ------------------------------------------------------------ 小物 */

/** チェックマークの札(ふわふわ浮かぶ) */
function CheckBadge({ x, y, delay = "0s" }: { x: number; y: number; delay?: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <g className="animate-float-y" style={{ animationDelay: delay, animationDuration: "3.4s" }}>
        <g transform={`matrix(${C.toFixed(3)},-0.5,0,1,0,0)`}>
          <rect x="0" y="0" width="40" height="34" fill="#F7D9E1" />
          <rect x="4" y="4" width="40" height="34" fill="#FBEAEE" stroke="#F3CDD6" />
          <path
            d="M14 21 l7 7 l14 -16"
            fill="none"
            stroke="#A83B57"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            className="animate-draw"
            style={{ animationDelay: "0.4s" }}
          />
        </g>
      </g>
    </g>
  );
}

/** 順に書かれていく線 */
function TypingLine({ x, y, w, delay, color = "#E4A0B0" }: { x: number; y: number; w: number; delay: number; color?: string }) {
  return (
    <line
      x1={x}
      y1={y}
      x2={x + w}
      y2={y}
      stroke={color}
      strokeWidth="5"
      strokeDasharray="1"
      pathLength={1}
      className="animate-draw"
      style={{ animationDelay: `${delay}s`, animationDuration: "1.4s", animationIterationCount: "infinite", animationDirection: "alternate" }}
    />
  );
}

/** 机の脚と天板 */
function Desk({ x, y }: { x: number; y: number }) {
  const legs: [number, number][] = [
    [x + 2, y + 2],
    [x + 104, y + 2],
    [x + 2, y + 66],
    [x + 104, y + 66],
  ];
  return (
    <g>
      {legs.map(([lx, ly]) => (
        <Box key={`${lx}-${ly}`} x={lx} y={ly} z={0} w={4} d={4} h={52} top="#EFE7EA" left="#E2D6DB" right="#D6C8CE" />
      ))}
      <Box x={x} y={y} z={52} w={110} d={72} h={5} top="#FFFFFF" left="#EFE7EA" right="#E2D6DB" />
    </g>
  );
}

/* ================================================================ 01 経歴から案件をつくる */

function SceneCreate() {
  return (
    <g>
      {/* 経歴カード(奥に立つパネル) */}
      <Box x={0} y={60} z={0} w={8} d={140} h={150} top="#E9C3CE" left="#D9A5B4" right="#E4A0B0" />
      <g transform={faceX(8.1, 200, 150)}>
        <rect x="6" y="6" width="128" height="138" fill="#FFFFFF" />
        <rect x="6" y="6" width="128" height="30" fill="#FBEAEE" />
        <circle cx="30" cy="40" r="15" fill="#F3CDD6" stroke="#fff" strokeWidth="3" />
        <circle cx="30" cy="36" r="5.5" fill="#A83B57" />
        <path d="M20 50 Q30 40 40 50z" fill="#A83B57" />
        <TypingLine x={52} y={46} w={62} delay={0} color="#D07189" />
        <TypingLine x={18} y={70} w={96} delay={0.3} />
        <TypingLine x={18} y={82} w={74} delay={0.6} />
        {/* スキルのタグ */}
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={18 + i * 34}
            y="98"
            width="28"
            height="12"
            fill={i === 0 ? "#A83B57" : "#F3CDD6"}
            className="animate-pulse"
            style={{ animationDelay: `${i * 0.4}s`, animationDuration: "2.4s" }}
          />
        ))}
        <TypingLine x={18} y={124} w={88} delay={0.9} />
      </g>

      {/* 企業のビル */}
      <Box x={150} y={-30} z={0} w={60} d={60} h={170} top="#F3CDD6" left="#FFFFFF" right="#F1E4E8" />
      <g transform={faceY(30, 150, 170)}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect
            key={i}
            x={8 + (i % 3) * 17}
            y={14 + Math.floor(i / 3) * 34}
            width="11"
            height="22"
            fill="#E4A0B0"
            className="animate-pulse"
            style={{ animationDelay: `${(i % 5) * 0.45}s`, animationDuration: "3s" }}
          />
        ))}
      </g>
      <g transform={faceX(210, 30, 170)}>
        {Array.from({ length: 12 }).map((_, i) => (
          <rect key={i} x={8 + (i % 3) * 17} y={14 + Math.floor(i / 3) * 34} width="11" height="22" fill="#D9A5B4" />
        ))}
      </g>
      <Box x={170} y={-10} z={170} w={20} d={20} h={14} top="#E4A0B0" left="#D07189" right="#B7627A" />

      {/* 経歴 → 企業へ、提案書が飛んでいく */}
      <path id="create-path" d="M150 120 Q230 20 318 96" fill="none" stroke="#D07189" strokeWidth="2.5" strokeDasharray="6 6" className="animate-dash-flow" />
      <g>
        <animateMotion dur="3.2s" repeatCount="indefinite" rotate="0" keyPoints="0;1" keyTimes="0;1" calcMode="linear">
          <mpath href="#create-path" />
        </animateMotion>
        <rect x="-13" y="-16" width="26" height="32" fill="#FFFFFF" stroke="#A83B57" strokeWidth="2" />
        <path d="M-7 -7h14M-7 -1h14M-7 5h9" stroke="#E4A0B0" strokeWidth="2.4" />
        <rect x="-13" y="-16" width="26" height="7" fill="#A83B57" />
      </g>
      {/* 「提案」の吹き出し */}
      <g transform="translate(206,28)">
        <g className="animate-float-y" style={{ animationDuration: "3s" }}>
          <rect x="-44" y="-14" width="88" height="26" fill="#A83B57" />
          <path d="M-6 12 L0 20 L6 12z" fill="#A83B57" />
          <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">企業へ提案</text>
        </g>
      </g>

      <CheckBadge x={352} y={26} delay="-1s" />
      <StandingAdvisor x={176} y={196} />
    </g>
  );
}

/* ================================================================ 02 守りの実務 */

function SceneDefense() {
  const docs = [
    { label: "規程", x: 74, y: 120, color: "#A83B57" },
    { label: "監査", x: 344, y: 92, color: "#D07189" },
    { label: "チェックシート", x: 118, y: 340, color: "#8E2441" },
  ];
  return (
    <g>
      {/* 床の台 */}
      <Box x={20} y={20} z={0} w={180} d={160} h={10} top="#FBF3F5" left="#EFE0E5" right="#E6D3DA" />

      {/* 書類の束(左手前) */}
      {[0, 1, 2, 3].map((i) => (
        <Box
          key={i}
          x={44 + (i % 2) * 3}
          y={118}
          z={10 + i * 9}
          w={44}
          d={34}
          h={8}
          top="#FFFFFF"
          left={["#F3CDD6", "#E4A0B0", "#F3CDD6", "#D9A5B4"][i]}
          right={["#E9C3CE", "#D07189", "#E9C3CE", "#C97E93"][i]}
        />
      ))}

      {/* 盾(光の輪つき) */}
      <g transform="translate(206,150)">
        <circle r="78" fill="none" stroke="#F3CDD6" strokeWidth="2">
          <animate attributeName="r" values="62;92" dur="2.6s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.9;0" dur="2.6s" repeatCount="indefinite" />
        </circle>
        <circle r="66" fill="#FBEAEE" />
        <g className="animate-float-y" style={{ animationDuration: "4s" }}>
          <path d="M6 -54 L58 -36 V2 C58 34 36 56 6 68 C-24 56 -46 34 -46 2 V-36z" fill="#7A1E35" opacity="0.35" />
          <path d="M0 -58 L52 -40 V-2 C52 30 30 52 0 64 C-30 52 -52 30 -52 -2 V-40z" fill="url(#shield)" />
          <path d="M0 -44 L38 -31 V-3 C38 21 22 38 0 47z" fill="#FFFFFF" opacity="0.16" />
          <path
            d="M-22 2 L-6 18 L24 -16"
            fill="none"
            stroke="#fff"
            strokeWidth="9"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1"
            className="animate-draw"
            style={{ animationDelay: "0.3s" }}
          />
        </g>
      </g>

      {/* 虫めがね(書類を確認して回る) */}
      <g>
        <animateTransform
          attributeName="transform"
          type="translate"
          values="120 200; 160 222; 132 246; 120 200"
          dur="5s"
          repeatCount="indefinite"
        />
        <circle r="17" fill="#FFFFFF" fillOpacity="0.55" stroke="#4A1020" strokeWidth="5" />
        <path d="M12 12 L28 28" stroke="#4A1020" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* 守りの実務の札 */}
      {docs.map((d, i) => (
        <g key={d.label} transform={`translate(${d.x},${d.y})`}>
          <g className="animate-float-y" style={{ animationDelay: `${-i * 1.1}s`, animationDuration: "3.6s" }}>
            <rect x={-(d.label.length * 7 + 16)} y="-14" width={d.label.length * 14 + 32} height="28" fill="#FFFFFF" stroke="#F3CDD6" />
            <rect x={-(d.label.length * 7 + 16)} y="-14" width="5" height="28" fill={d.color} />
            <text x="3" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4A1020">
              {d.label}
            </text>
          </g>
        </g>
      ))}

      <StandingAdvisor x={304} y={196} />
    </g>
  );
}

/* ================================================================ 03 本業と両立 */

function SceneSideJob() {
  return (
    <g>
      {/* 奥の窓: 左が昼(本業)、右が夜(案件) */}
      <Box x={0} y={50} z={20} w={8} d={150} h={160} top="#E9C3CE" left="#D9A5B4" right="#E4A0B0" />
      <g transform={faceX(8.1, 200, 180)}>
        <rect x="6" y="6" width="68" height="148" fill="#FDF1F4" />
        <rect x="76" y="6" width="68" height="148" fill="#5A1A2C" />
        {/* 昼 */}
        <circle cx="40" cy="46" r="15" fill="#F7C6A5">
          <animate attributeName="r" values="14;17;14" dur="3s" repeatCount="indefinite" />
        </circle>
        <rect x="18" y="98" width="44" height="40" fill="#F3CDD6" />
        {[0, 1, 2, 3].map((i) => (
          <rect key={i} x={24 + (i % 2) * 18} y={106 + Math.floor(i / 2) * 14} width="10" height="8" fill="#fff" />
        ))}
        {/* 夜 */}
        <path d="M118 34 a14 14 0 1 0 12 22 a11 11 0 1 1 -12 -22z" fill="#F7D9E1" />
        {[
          [92, 30],
          [104, 70],
          [130, 88],
          [96, 110],
          [126, 128],
        ].map(([cx, cy], i) => (
          <circle key={i} cx={cx} cy={cy} r="2" fill="#FBEAEE">
            <animate attributeName="opacity" values="0.2;1;0.2" dur={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </g>
      <g transform={faceX(8.1, 200, 18)}>
        <text x="40" y="0" textAnchor="middle" fontSize="12" fontWeight="800" fill="#A83B57">本業</text>
        <text x="110" y="0" textAnchor="middle" fontSize="12" fontWeight="800" fill="#A83B57">案件</text>
      </g>

      {/* カバン(本業) */}
      <Box x={44} y={150} z={0} w={34} d={12} h={26} top="#8E2441" left="#7A1E35" right="#5A1A2C" />
      <path d={`M${iso(54, 162, 26)[0]} ${iso(54, 162, 26)[1]} q6 -12 14 -4`} fill="none" stroke="#4A1020" strokeWidth="3" />

      {/* 机とノートPC */}
      <Desk x={150} y={70} />
      <Box x={196} y={92} z={57} w={30} d={40} h={2} top="#E6DBDF" left="#D6C8CE" right="#CBBCC2" />
      <Box x={194} y={92} z={59} w={3} d={40} h={28} top="#5A1A2C" left="#4A1020" right="#3A0C19" />
      <g transform={faceX(197.2, 130, 85)}>
        <rect x="3" y="3" width="32" height="20" fill="#E4A0B0" className="animate-pulse" style={{ animationDuration: "2s" }} />
      </g>
      {/* マグカップ */}
      <Box x={240} y={110} z={57} w={8} d={8} h={10} top="#F3CDD6" left="#FFFFFF" right="#EFE7EA" />

      {/* 時計と「1時間〜」 */}
      <Clock x={312} y={62} />
      <g transform="translate(352,108)">
        <g className="animate-float-y" style={{ animationDuration: "3.2s", animationDelay: "-1.5s" }}>
          <rect x="-36" y="-13" width="72" height="26" fill="#A83B57" />
          <text x="0" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#fff">1時間〜</text>
        </g>
      </g>

      <SeatedWorker x={330} y={290} />
    </g>
  );
}

/* ================================================================ 04 すべて代行 */

function SceneProxy() {
  const tasks = ["案件開拓", "単価交渉", "契約", "請求"];
  return (
    <g>
      {/* 担当者の机(左奥) */}
      <Box x={10} y={110} z={0} w={70} d={60} h={44} top="#FFFFFF" left="#EFE7EA" right="#E2D6DB" />
      {/* 書類の山 */}
      {[0, 1, 2].map((i) => (
        <Box key={i} x={24} y={124} z={44 + i * 7} w={30} d={24} h={6} top="#FFFFFF" left={i % 2 ? "#F3CDD6" : "#E4A0B0"} right={i % 2 ? "#E9C3CE" : "#D07189"} />
      ))}
      <StandingAdvisor x={60} y={150} />

      {/* 担当者が引き受ける仕事の札(順にチェックが入る) */}
      {tasks.map((t, i) => (
        <g key={t} transform={`translate(${196 + (i % 2) * 22},${54 + i * 40})`}>
          <g className="animate-float-y" style={{ animationDelay: `${-i * 0.8}s`, animationDuration: "3.6s" }}>
            <rect x="-6" y="-15" width="116" height="30" fill="#FFFFFF" stroke="#F3CDD6" />
            <rect x="-6" y="-15" width="30" height="30" fill="#A83B57" />
            <path
              d="M2 0 l5 5 l9 -10"
              stroke="#fff"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              className="animate-draw"
              style={{ animationDelay: `${0.4 + i * 0.5}s` }}
            />
            <text x="66" y="5" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4A1020">
              {t}
            </text>
          </g>
        </g>
      ))}
      {/* 札からあなたへ向かう点線 */}
      <path d="M180 200 Q160 260 230 300" fill="none" stroke="#D07189" strokeWidth="2.5" strokeDasharray="6 6" className="animate-dash-flow" />

      {/* 専門業務に集中するあなた */}
      <Desk x={150} y={70} />
      <Box x={196} y={92} z={57} w={30} d={40} h={2} top="#E6DBDF" left="#D6C8CE" right="#CBBCC2" />
      <Box x={194} y={92} z={59} w={3} d={40} h={28} top="#5A1A2C" left="#4A1020" right="#3A0C19" />
      <g transform={faceX(197.2, 130, 85)}>
        <rect x="3" y="3" width="32" height="20" fill="#E4A0B0" className="animate-pulse" style={{ animationDuration: "2s" }} />
      </g>
      <SeatedWorker x={330} y={290} />
    </g>
  );
}

/** 時計(針が回る) */
function Clock({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <g className="animate-float-y" style={{ animationDuration: "3.6s", animationDelay: "-1s" }}>
        <circle r="24" fill="#FFFFFF" stroke="#E4A0B0" strokeWidth="4" />
        <path d="M0 0 V-13" stroke="#4A1020" strokeWidth="2.8" strokeLinecap="round" />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite" />
          <path d="M0 0 L11 7" stroke="#A83B57" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <circle r="2.6" fill="#4A1020" />
      </g>
    </g>
  );
}

export function TalentIsoIllust({ scene, className }: { scene: Scene; className?: string }) {
  const id = `iso-${scene}`;
  return (
    <svg viewBox="0 0 420 420" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id="suit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A83B57" />
          <stop offset="1" stopColor="#5A1A2C" />
        </linearGradient>
        <linearGradient id="shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#D07189" />
          <stop offset="1" stopColor="#8E2441" />
        </linearGradient>
        <linearGradient id="shield" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E0577D" />
          <stop offset="1" stopColor="#7A1E35" />
        </linearGradient>
        <radialGradient id={`${id}-blob`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#F3CDD6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F3CDD6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 床のやわらかい影 */}
      <ellipse cx="210" cy="330" rx="190" ry="70" fill={`url(#${id}-blob)`} />

      {scene === "create" ? <SceneCreate /> : scene === "defense" ? <SceneDefense /> : scene === "proxy" ? <SceneProxy /> : <SceneSideJob />}
    </svg>
  );
}
