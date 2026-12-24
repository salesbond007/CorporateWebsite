/**
 * 共催ウェビナー事業LPの図とイラスト。
 * 線の描画は、親の <Reveal>(group/reveal)が画面に入ったときに始まる。
 * 数字の入ったデータは使わず、仕組みを示すイメージ図だけにしている。
 */

const WINE = "#7A1E35";

/* ------------------------------------------------------------------ 線のアイコン */

const draw =
  "[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] duration-[1200ms] ease-out group-data-[visible=true]/reveal:[stroke-dashoffset:0]";

function Icon({ paths, className }: { paths: string[]; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className ?? "h-14 w-14"}>
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={1}
          fill="none"
          stroke={WINE}
          strokeWidth="2.6"
          strokeLinecap="square"
          strokeLinejoin="miter"
          className={draw}
          style={{ transitionDelay: `${i * 180}ms` }}
        />
      ))}
    </svg>
  );
}

/** 理由1: 請求書と、対象外を外す印 */
export const ReasonIcon1 = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M14 6 H42 L50 14 V58 H14 Z", "M22 22 H42", "M22 31 H42", "M22 40 H32", "M36 44 L41 49 L50 38"]} />
);
/** 理由2: 的(関心のある担当者に絞る) */
export const ReasonIcon2 = ({ className }: { className?: string }) => (
  <Icon
    className={className}
    paths={[
      "M32 8 A24 24 0 1 1 31.9 8",
      "M32 18 A14 14 0 1 1 31.9 18",
      "M32 28 A4 4 0 1 1 31.9 28",
      "M32 32 L56 8",
      "M48 8 H56 V16",
    ]}
  />
);
/** 理由3: ほぼノーリスク(チェックの入った盾) */
export const ReasonIcon3 = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M32 6 L54 14 V30 C54 44 44 53 32 58 C20 53 10 44 10 30 V14 Z", "M21 31 L29 39 L44 23"]} />
);

/* ------------------------------------------------------------------ 相性の良い企業 */

/** AIコンサル・研修(ボードと上向きの線) */
export const FitIconConsulting = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M8 10 H56 V42 H8 Z", "M18 32 L26 24 L32 30 L46 18", "M32 42 V50", "M20 56 L32 48 L44 56"]} />
);
/** AI・システムの受託開発(コードの括弧) */
export const FitIconDevelopment = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M22 18 L8 32 L22 46", "M42 18 L56 32 L42 46", "M37 12 L27 52"]} />
);
/** SaaS・ITツール(ブラウザの画面と部品) */
export const FitIconSaas = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M8 12 H56 V52 H8 Z", "M8 22 H56", "M16 30 H30 V44 H16 Z", "M36 31 H48", "M36 38 H48", "M36 45 H44"]} />
);
/** セキュリティ(鍵) */
export const FitIconSecurity = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M16 28 H48 V56 H16 Z", "M22 28 V20 A10 10 0 0 1 42 20 V28", "M32 38 V46"]} />
);
/** DX支援・SIer(つながる仕組み) */
export const FitIconDx = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M10 10 H24 V24 H10 Z", "M40 10 H54 V24 H40 Z", "M10 40 H24 V54 H10 Z", "M40 40 H54 V54 H40 Z", "M24 17 H40", "M47 24 V40", "M24 47 H40"]} />
);
/** IT人材サービス(人) */
export const FitIconTalent = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M32 8 A10 10 0 1 1 31.9 8", "M12 56 V50 A14 14 0 0 1 26 36 H38 A14 14 0 0 1 52 50 V56"]} />
);
