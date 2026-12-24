/**
 * AI・セキュリティ商材向けリード獲得LPの図とイラスト。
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
/** 理由3: まとめてお任せ(チェックの付いた一覧) */
export const ReasonIcon3 = ({ className }: { className?: string }) => (
  <Icon
    className={className}
    paths={["M12 10 H52 V58 H12 Z", "M19 22 L23 26 L30 18", "M35 22 H45", "M19 36 L23 40 L30 32", "M35 36 H45", "M19 50 L23 54 L30 46", "M35 50 H45"]}
  />
);
