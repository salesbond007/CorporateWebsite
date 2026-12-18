/*
 * セキュリティ人材LP「選ばれる理由」のイラスト。
 * 手足を太い線で描くフラットな人物(顔は描かない)と小物で、各理由を表す。
 * 参考画像のタッチを踏まえつつ、構図・人物・小物はすべてオリジナルで描いている。
 */

export type FlatScene = "calendar" | "magnifier" | "proposal" | "proxy";

const SKIN = "#F5CDBF";
const HAIR = "#2F1C22";
const WINE = "#7A1E35";
const ROSE = "#7A1E35";
const PINK = "#E6E6E6";
const PALE = "#F2F2F2";
const PANTS = "#3A3A3F";
const SHOE = "#1F2033";
const LINE = "#D9D9D9";

type Pt = [number, number];
const pts = (a: Pt[]) => a.map((p) => p.join(",")).join(" ");

/* ------------------------------------------------------------ 人物 */

function Person({
  x,
  y,
  flip = false,
  jacket = WINE,
  tie = "#D9D9D9",
  skirt = false,
  longHair = false,
  armL,
  armR,
  legL,
  legR,
  lift = 0,
}: {
  x: number;
  y: number;
  flip?: boolean;
  jacket?: string;
  tie?: string;
  skirt?: boolean;
  longHair?: boolean;
  armL: Pt[];
  armR: Pt[];
  legL: Pt[];
  legR: Pt[];
  /** 座った姿勢のときに上半身を下げる量 */
  lift?: number;
}) {
  const shoe = (leg: Pt[]) => {
    const [fx, fy] = leg[leg.length - 1];
    return <path d={`M${fx - 5} ${fy - 3} h17 a3 3 0 0 1 0 6 h-17z`} fill={SHOE} />;
  };
  const legColor = skirt ? SKIN : PANTS;
  const legWidth = skirt ? 8 : 14;
  return (
    <g transform={`translate(${x},${y}) scale(${flip ? -1 : 1},1)`}>
      <ellipse cx="4" cy="2" rx="38" ry="6" fill={WINE} opacity="0.1" />
      {/* 脚 */}
      <polyline points={pts(legL)} fill="none" stroke={legColor} strokeWidth={legWidth} strokeLinecap="round" strokeLinejoin="round" />
      <polyline points={pts(legR)} fill="none" stroke={legColor} strokeWidth={legWidth} strokeLinecap="round" strokeLinejoin="round" />
      {shoe(legL)}
      {shoe(legR)}
      <g transform={`translate(0,${lift})`}>
        {/* 胴体 */}
        {skirt ? <path d="M-19 -104 L19 -104 L26 -66 L-26 -66z" fill={PANTS} /> : null}
        <path d="M-21 -160 Q0 -165 21 -160 L18 -96 L-18 -96z" fill={jacket} />
        <path d="M-8 -161 L0 -144 L8 -161z" fill="#FFFFFF" />
        {skirt ? null : <path d="M-2.5 -157 h5 l2 30 l-4.5 6 l-4.5 -6z" fill={tie} />}
        {/* 腕 */}
        <polyline points={pts(armL)} fill="none" stroke={jacket} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <polyline points={pts(armR)} fill="none" stroke={jacket} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={armL[armL.length - 1][0]} cy={armL[armL.length - 1][1]} r="5.5" fill={SKIN} />
        <circle cx={armR[armR.length - 1][0]} cy={armR[armR.length - 1][1]} r="5.5" fill={SKIN} />
        {/* 頭 */}
        <rect x="-5" y="-170" width="10" height="11" fill={SKIN} />
        {longHair ? (
          <path d="M-16 -178 Q-18 -201 0 -201 Q18 -201 16 -178 L18 -154 Q8 -156 9 -174 Q0 -188 -9 -174 Q-8 -156 -18 -154z" fill={HAIR} />
        ) : null}
        <ellipse cx="0" cy="-181" rx="13" ry="15" fill={SKIN} />
        {longHair ? (
          <path d="M-14 -182 Q-14 -199 0 -199 Q14 -199 14 -182 Q6 -192 -4 -190 Q-10 -188 -14 -182z" fill={HAIR} />
        ) : (
          <path d="M-14 -180 Q-16 -200 1 -200 Q16 -199 14 -183 Q12 -191 2 -190 Q-8 -191 -11 -186 Q-12 -183 -14 -180z" fill={HAIR} />
        )}
      </g>
    </g>
  );
}

const STAND_L: Pt[] = [[-8, -98], [-9, -52], [-10, -5]];
const STAND_R: Pt[] = [[8, -98], [9, -52], [10, -5]];

/* ------------------------------------------------------------ 小物 */

function Plant({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <path d="M0 -6 Q-22 -40 -10 -70 Q4 -44 0 -6z" fill="#9A9A9A" />
      <path d="M2 -6 Q20 -36 30 -52 Q30 -22 2 -6z" fill="#B5B5B5" />
      <path d="M-2 -6 Q-26 -24 -34 -40 Q-10 -36 -2 -6z" fill="#7E7E7E" />
      <path d="M-14 -8 h30 l-4 30 h-22z" fill={WINE} />
    </g>
  );
}

function Tag({ x, y, w, label }: { x: number; y: number; w: number; label: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <animateTransform attributeName="transform" type="translate" additive="sum" values="0 0;0 -4;0 0" dur="3.2s" repeatCount="indefinite" />
      <rect width={w} height="24" fill={WINE} />
      <text x={w / 2} y="16.5" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF" letterSpacing="1">
        {label}
      </text>
    </g>
  );
}

function Backdrop() {
  return (
    <g>
      <circle cx="210" cy="150" r="120" fill={PALE} />
      <ellipse cx="210" cy="270" rx="185" ry="12" fill={WINE} opacity="0.06" />
    </g>
  );
}

/* ------------------------------------------------------------ 01 週2日から(カレンダー) */

function SceneCalendar() {
  const days = ["月", "火", "水", "木", "金", "土", "日"];
  return (
    <g>
      <Backdrop />
      <Plant x={52} y={246} />
      {/* 時計 */}
      <g transform="translate(76,74)">
        <circle r="22" fill="#FFFFFF" stroke={ROSE} strokeWidth="4" />
        <path d="M0 0 L9 6" fill="none" stroke={WINE} strokeWidth="3" strokeLinecap="round" />
        <path d="M0 -13 V0" fill="none" stroke={WINE} strokeWidth="3" strokeLinecap="round">
          <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="8s" repeatCount="indefinite" />
        </path>
      </g>
      {/* カレンダー */}
      <g transform="translate(212,48)">
        <rect width="176" height="164" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
        <rect width="176" height="30" fill={WINE} />
        <rect x="30" y="-8" width="6" height="16" fill={PANTS} />
        <rect x="140" y="-8" width="6" height="16" fill={PANTS} />
        {days.map((d, c) => (
          <text key={d} x={18 + c * 23.5} y="21" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF">
            {d}
          </text>
        ))}
        {Array.from({ length: 4 }).map((_, r) =>
          days.map((_, c) => {
            const on = c === 1 || c === 3;
            return (
              <g key={`${r}-${c}`} transform={`translate(${8 + c * 23.5},${42 + r * 29})`}>
                <rect width="20" height="22" fill={on ? ROSE : "#F0F0F0"}>
                  {on ? <animate attributeName="opacity" values="0.55;1;0.55" dur="3s" begin={`${r * 0.35}s`} repeatCount="indefinite" /> : null}
                </rect>
                {on ? <path d="M5 11 l4 4 l7 -8" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /> : null}
              </g>
            );
          }),
        )}
      </g>
      <Tag x={300} y={222} w={78} label="週2日〜" />
      {/* 人物: カレンダーを指す */}
      <Person
        x={148}
        y={266}
        armR={[[19, -154], [40, -170], [62, -188]]}
        armL={[[-19, -154], [-27, -126], [-20, -102]]}
        legL={STAND_L}
        legR={STAND_R}
      />
    </g>
  );
}

/* ------------------------------------------------------------ 02 専門案件だけ(虫めがね) */

function SceneMagnifier() {
  return (
    <g>
      <Backdrop />
      {/* 一般の案件(奥・淡色) */}
      <g opacity="0.55">
        <rect x="286" y="40" width="104" height="138" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
        <rect x="268" y="54" width="104" height="138" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
      </g>
      {/* セキュリティ案件(手前) */}
      <g transform="translate(248,70)">
        <rect width="110" height="146" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
        <rect x="14" y="12" width="56" height="7" fill={PINK} />
        <path d="M55 28 L80 37 V56 Q80 74 55 84 Q30 74 30 56 V37z" fill={WINE} />
        <path d="M44 55 l8 8 l15 -16" fill="none" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="14" y="110" width="82" height="6" fill={PINK} />
        <rect x="14" y="124" width="60" height="6" fill={PINK} />
      </g>
      {/* 虫めがね */}
      <g>
        <animateTransform attributeName="transform" type="translate" values="0 0;-4 3;0 0" dur="4s" repeatCount="indefinite" />
        <line x1="276" y1="146" x2="236" y2="170" stroke={PANTS} strokeWidth="11" strokeLinecap="round" />
        <circle cx="303" cy="124" r="38" fill="#FFFFFF" fillOpacity="0.25" stroke={ROSE} strokeWidth="9" />
      </g>
      <Tag x={46} y={56} w={112} label="セキュリティ専門" />
      {/* 人物: 虫めがねを両手で持つ */}
      <Person
        x={186}
        y={266}
        skirt
        longHair
        jacket={ROSE}
        armR={[[19, -154], [40, -130], [54, -100]]}
        armL={[[-19, -154], [-4, -120], [44, -96]]}
        legL={[[-7, -68], [-8, -36], [-9, -5]]}
        legR={[[7, -68], [8, -36], [9, -5]]}
      />
    </g>
  );
}

/* ------------------------------------------------------------ 03 案件を取りにいく(提案) */

function SceneProposal() {
  return (
    <g>
      <Backdrop />
      {/* 企業のビル */}
      <g transform="translate(300,64)">
        <rect width="84" height="204" fill={PINK} />
        <rect x="84" y="10" width="16" height="194" fill="#D2D2D2" />
        {Array.from({ length: 6 }).map((_, r) =>
          [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={12 + c * 22} y={16 + r * 30} width="14" height="18" fill="#FFFFFF" />),
        )}
        <line x1="70" y1="0" x2="70" y2="-34" stroke={PANTS} strokeWidth="3" />
        <path d="M70 -34 L96 -26 L70 -18z" fill={ROSE}>
          <animateTransform attributeName="transform" type="skewY" values="0;-6;0" dur="2.4s" repeatCount="indefinite" />
        </path>
      </g>
      {/* 提案の動き */}
      <path d="M232 122 Q262 66 296 96" fill="none" stroke={ROSE} strokeWidth="2.5" strokeDasharray="6 6">
        <animate attributeName="stroke-dashoffset" values="24;0" dur="1.2s" repeatCount="indefinite" />
      </path>
      <path d="M288 88 l10 8 l-12 4z" fill={ROSE} />
      <Tag x={204} y={34} w={92} label="企業へ提案" />
      {/* スピード線 */}
      <g stroke={LINE} strokeWidth="4" strokeLinecap="round">
        <line x1="44" y1="150" x2="82" y2="150" />
        <line x1="30" y1="172" x2="78" y2="172" />
        <line x1="50" y1="194" x2="84" y2="194" />
      </g>
      {/* 書類 */}
      <g transform="translate(210,110)">
        <rect width="30" height="38" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
        <rect x="6" y="8" width="18" height="4" fill={ROSE} />
        <rect x="6" y="17" width="18" height="3" fill={PINK} />
        <rect x="6" y="24" width="12" height="3" fill={PINK} />
      </g>
      {/* かばん */}
      <rect x="98" y="166" width="32" height="24" fill={PANTS} />
      <path d="M108 166 v-5 h12 v5" fill="none" stroke={PANTS} strokeWidth="3" />
      {/* 人物: 書類を手に歩く */}
      <Person
        x={150}
        y={266}
        armR={[[19, -154], [42, -140], [62, -136]]}
        armL={[[-19, -154], [-30, -128], [-36, -104]]}
        legL={[[-8, -98], [-22, -52], [-38, -8]]}
        legR={[[8, -98], [22, -54], [30, -5]]}
      />
    </g>
  );
}

/* ------------------------------------------------------------ 04 すべて代行 */

function SceneProxy() {
  const tasks = ["案件開拓", "単価交渉", "契約", "請求"];
  return (
    <g>
      <Backdrop />
      {/* チェックリスト */}
      <g transform="translate(130,34)">
        <rect width="112" height="128" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
        <rect width="112" height="8" fill={WINE} />
        {tasks.map((t, i) => (
          <g key={t} transform={`translate(12,${24 + i * 26})`}>
            <rect width="16" height="16" fill={i === 0 ? ROSE : "#FFFFFF"} stroke={ROSE} strokeWidth="2">
              <animate attributeName="fill" values={`#FFFFFF;${ROSE};${ROSE};#FFFFFF`} keyTimes="0;0.15;0.9;1" dur="6s" begin={`${i * 0.7}s`} repeatCount="indefinite" />
            </rect>
            <path d="M3.5 8 l3 3.5 l6 -7" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <text x="26" y="12.5" fontSize="11" fontWeight="700" fill={PANTS}>
              {t}
            </text>
          </g>
        ))}
      </g>
      {/* 担当者: チェックリストを指す */}
      <Person
        x={88}
        y={266}
        armR={[[19, -154], [36, -168], [48, -186]]}
        armL={[[-19, -154], [-26, -126], [-20, -102]]}
        legL={STAND_L}
        legR={STAND_R}
      />
      {/* 机・PC */}
      <rect x="282" y="172" width="118" height="7" fill="#FFFFFF" stroke={LINE} strokeWidth="2" />
      <rect x="388" y="179" width="6" height="88" fill={LINE} />
      <rect x="290" y="179" width="6" height="88" fill={LINE} />
      <path d="M312 138 h44 l-4 32 h-40z" fill={PANTS} />
      <rect x="300" y="168" width="58" height="4" fill="#B9B4C4" />
      <rect x="318" y="145" width="28" height="3" fill={ROSE} />
      <rect x="318" y="153" width="20" height="3" fill="#8F8AA6" />
      {/* いす */}
      <rect x="208" y="202" width="46" height="7" fill={PANTS} />
      <rect x="204" y="146" width="7" height="62" fill={PANTS} />
      <line x1="231" y1="209" x2="231" y2="258" stroke={PANTS} strokeWidth="5" />
      <path d="M212 262 h38" stroke={PANTS} strokeWidth="5" strokeLinecap="round" />
      {/* 専門業務に集中する人 */}
      <Person
        x={236}
        y={266}
        lift={30}
        jacket="#55555C"
        tie={ROSE}
        armR={[[19, -154], [40, -134], [64, -134]]}
        armL={[[-19, -154], [6, -132], [58, -138]]}
        legL={[[-8, -68], [30, -68], [32, -5]]}
        legR={[[8, -68], [40, -66], [42, -5]]}
      />
      <Tag x={290} y={102} w={104} label="専門業務に専念" />
    </g>
  );
}

const scenes: Record<FlatScene, () => JSX.Element> = {
  calendar: SceneCalendar,
  magnifier: SceneMagnifier,
  proposal: SceneProposal,
  proxy: SceneProxy,
};

export function TalentFlatIllust({ scene, className }: { scene: FlatScene; className?: string }) {
  const Scene = scenes[scene];
  return (
    <svg viewBox="0 0 420 290" className={className} role="img" aria-hidden="true">
      <Scene />
    </svg>
  );
}
