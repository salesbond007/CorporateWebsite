/**
 * BONDオンラインカンファレンスLPのアイコン。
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

/** 比較検討されない: 的(1ジャンル1商材) */
export const ReasonIconFocus = ({ className }: { className?: string }) => (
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
/** 完全成果報酬: 円のコイン */
export const ReasonIconYen = ({ className }: { className?: string }) => (
  <Icon className={className} paths={["M32 6 A26 26 0 1 1 31.9 6", "M21 18 L32 33 L43 18", "M32 33 V48", "M23 34 H41", "M23 41 H41"]} />
);
/** ブランディングになる: 演台とスポットライト */
export const ReasonIconStage = ({ className }: { className?: string }) => (
  <Icon
    className={className}
    paths={["M32 6 A8 8 0 1 1 31.9 6", "M16 42 V38 A16 12 0 0 1 48 38 V42", "M10 42 H54", "M16 42 L20 58 H44 L48 42", "M8 8 L14 14", "M56 8 L50 14"]}
  />
);
/** 開催後も使える: QRコード */
export const ReasonIconQr = ({ className }: { className?: string }) => (
  <Icon
    className={className}
    paths={["M8 8 H26 V26 H8 Z", "M38 8 H56 V26 H38 Z", "M8 38 H26 V56 H8 Z", "M16 17 H18", "M46 17 H48", "M16 47 H18", "M38 38 V46 H46", "M56 38 V44", "M38 56 H44", "M54 52 V56 H50"]}
  />
);
