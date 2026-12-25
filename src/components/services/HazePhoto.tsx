import Image from "next/image";

type Props = { src: string; sizes: string; className?: string };

/**
 * カードの写真。通常は白いモヤ、触れると赤いモヤに変わる。
 * 親のリンクに `group/card` を付けて使う(トップページとサービス一覧で共通)。
 */
export function HazePhoto({ src, sizes, className }: Props) {
  return (
    <span className={`relative block shrink-0 overflow-hidden bg-white ${className ?? ""}`}>
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-[1200ms] ease-expo group-hover/card:scale-[1.07] group-active/card:scale-[1.07]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/45 to-white/25 transition-opacity duration-500 group-hover/card:opacity-0 group-focus-visible/card:opacity-0 group-active/card:opacity-0 group-active/card:duration-150"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-brand-800/90 via-brand-600/50 to-brand-500/25 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 group-focus-visible/card:opacity-100 group-active/card:opacity-100 group-active/card:duration-150"
      />
    </span>
  );
}
