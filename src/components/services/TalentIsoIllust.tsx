/*
 * セキュリティ人材LP「セキュプロの強み」のアイソメトリック(斜め上から見た立体)イラスト。
 * いただいた参考画像(大きな画面・チェックマーク・説明する人・デスクで作業する人)の構図をもとに、
 * セキュプロのワインレッドの配色でオリジナルに描いている。
 */

type Scene = "create" | "defense" | "sidejob";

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

/** デスク(天板 + 脚)とモニター。モニターの中のタイルが順に光る */
function DeskWithMonitor({ x, y }: { x: number; y: number }) {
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
      {/* キーボード */}
      <Box x={x + 56} y={y + 12} z={57} w={20} d={34} h={2} top="#E6DBDF" left="#D6C8CE" right="#CBBCC2" />
      {/* マウス */}
      <Box x={x + 62} y={y + 2} z={57} w={8} d={6} h={2} top="#F3CDD6" left="#E4A0B0" right="#D07189" />
      {/* モニター(スタンド・画面) */}
      <Box x={x + 26} y={y + 20} z={57} w={6} d={6} h={18} top="#D6C8CE" left="#CBBCC2" right="#BFAFB6" />
      <Box x={x + 20} y={y - 2} z={70} w={6} d={52} h={40} top="#5A1A2C" left="#4A1020" right="#3A0C19" />
      <g transform={faceX(x + 26.2, y + 47, 106)}>
        {[0, 1, 2, 3].map((i) => (
          <rect
            key={i}
            x={4 + (i % 2) * 22}
            y={4 + Math.floor(i / 2) * 15}
            width="19"
            height="12"
            fill="#E4A0B0"
            className="animate-pulse"
            style={{ animationDelay: `${i * 0.35}s`, animationDuration: "2.4s" }}
          />
        ))}
      </g>
    </g>
  );
}

/** 大きな画面(奥に立つ)。中身は場面ごとに変える */
function BigScreen({ children }: { children: React.ReactNode }) {
  // 画面の左右(y): 200 → 40 / 高さ(z): 0 → 190
  return (
    <g>
      <Box x={0} y={40} z={0} w={10} d={160} h={190} top="#C97E93" left="#B7627A" right="#D07189" />
      {/* 画面の枠と白い面 */}
      <g transform={faceX(10.1, 200, 190)}>
        <rect x="6" y="6" width="148" height="178" fill="#E4A0B0" />
        <rect x="12" y="14" width="136" height="150" fill="#FFFFFF" />
        <rect x="12" y="14" width="136" height="14" fill="#FBEAEE" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={20 + i * 8} cy="21" r="2.4" fill="#E4A0B0" />
        ))}
        {children}
      </g>
    </g>
  );
}

/** 画面の中の、順に書かれていく線 */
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

/* ------------------------------------------------------------ 場面 */

function ScreenCreate() {
  // 経歴カード → 企業へ提案
  return (
    <g>
      <circle cx="34" cy="50" r="11" fill="#F3CDD6" />
      <circle cx="34" cy="47" r="4" fill="#A83B57" />
      <path d="M26 58 Q34 51 42 58z" fill="#A83B57" />
      <TypingLine x={52} y={45} w={70} delay={0} color="#D07189" />
      <TypingLine x={52} y={56} w={48} delay={0.3} />
      <TypingLine x={24} y={80} w={104} delay={0.6} />
      <TypingLine x={24} y={92} w={84} delay={0.9} />
      <TypingLine x={24} y={104} w={96} delay={1.2} />
      <rect x="24" y="122" width="58" height="22" fill="#A83B57" />
      <path d="M36 133h30M60 128l6 5-6 5" stroke="#fff" strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

function ScreenDefense() {
  // 盾のアイコン + チェックリスト
  return (
    <g>
      <path d="M44 38 l16 6 v12 c0 10 -7 17 -16 21 c-9 -4 -16 -11 -16 -21 v-12z" fill="#A83B57" />
      <path d="M37 56 l5 5 l9 -10" stroke="#fff" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <TypingLine x={70} y={48} w={56} delay={0} color="#D07189" />
      <TypingLine x={70} y={60} w={40} delay={0.3} />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x="24" y={92 + i * 20} width="11" height="11" fill="#FBEAEE" stroke="#E4A0B0" />
          <path
            d={`M26 ${98 + i * 20} l3 3 l5 -6`}
            stroke="#A83B57"
            strokeWidth="2.2"
            fill="none"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray="1"
            className="animate-draw"
            style={{ animationDelay: `${0.6 + i * 0.5}s`, animationDuration: "0.8s" }}
          />
          <TypingLine x={44} y={97 + i * 20} w={[80, 64, 72][i]} delay={0.4 + i * 0.5} />
        </g>
      ))}
    </g>
  );
}

function ScreenSideJob() {
  // 1週間の予定(本業と案件)
  const days = 7;
  return (
    <g>
      {Array.from({ length: days }).map((_, i) => (
        <g key={i}>
          <rect x={22 + i * 17} y="40" width="13" height="6" fill={i >= 5 ? "#E4A0B0" : "#EAD9DF"} />
          {i < 5 ? (
            <rect x={22 + i * 17} y="52" width="13" height="56" fill="#F1E8EB" />
          ) : null}
          {i === 1 || i === 3 ? (
            <rect
              x={22 + i * 17}
              y="112"
              width="13"
              height="14"
              fill="#D07189"
              className="animate-pulse"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          ) : null}
          {i === 5 ? (
            <rect x={22 + i * 17} y="92" width="13" height="34" fill="#A83B57" className="animate-pulse" style={{ animationDuration: "2.6s" }} />
          ) : null}
        </g>
      ))}
      <TypingLine x={22} y={140} w={64} delay={0.2} color="#D07189" />
    </g>
  );
}

/** 時計(秒針が回る) */
function Clock({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <g className="animate-float-y" style={{ animationDuration: "3.6s", animationDelay: "-1s" }}>
        <circle r="20" fill="#FFFFFF" stroke="#E4A0B0" strokeWidth="4" />
        <path d="M0 0 V-11" stroke="#4A1020" strokeWidth="2.6" strokeLinecap="round" />
        <g>
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="6s" repeatCount="indefinite" />
          <path d="M0 0 L9 6" stroke="#A83B57" strokeWidth="2" strokeLinecap="round" />
        </g>
        <circle r="2.4" fill="#4A1020" />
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
        <radialGradient id={`${id}-blob`} cx="0.3" cy="0.7" r="0.8">
          <stop offset="0" stopColor="#F3CDD6" stopOpacity="0.9" />
          <stop offset="1" stopColor="#F3CDD6" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 背景のやわらかい形 */}
      <path d="M-20 300 Q60 240 150 290 Q230 336 200 420 L-20 420z" fill={`url(#${id}-blob)`} className="animate-blob" style={{ transformBox: "fill-box", transformOrigin: "center" }} />
      <circle cx="380" cy="120" r="70" fill="#FBEAEE" opacity="0.7" />

      <BigScreen>
        {scene === "create" ? <ScreenCreate /> : scene === "defense" ? <ScreenDefense /> : <ScreenSideJob />}
      </BigScreen>

      <CheckBadge x={18} y={282} />

      <StandingAdvisor x={128} y={170} />

      <DeskWithMonitor x={150} y={70} />

      {scene === "sidejob" ? <Clock x={360} y={84} /> : null}

      <SeatedWorker x={330} y={290} />
    </svg>
  );
}
