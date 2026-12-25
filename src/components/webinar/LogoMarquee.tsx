import Image from "next/image";

/**
 * これまでの共催企業のロゴ。横に流れ続ける(無限ループ)。
 * ロゴは横長・縦長の差が大きいため、面積がそろうように高さを決める
 * (同じ面積で、縦横比に合わせて幅と高さを割り振る)。線の細いロゴは boost で少し大きくする。
 * 画像は public/webinar-logos に、高さ160pxで余白を切り詰めて置いている。
 */
const logos: { src: string; name: string; ratio: number; boost?: number }[] = [
  { src: "/webinar-logos/fce.webp", name: "株式会社FCE", ratio: 2.84 },
  { src: "/webinar-logos/halux.webp", name: "HALUX", ratio: 2.6 },
  { src: "/webinar-logos/egg-system.webp", name: "EGG SYSTEM", ratio: 5.09, boost: 1.5 },
  { src: "/webinar-logos/iyell.webp", name: "iYell株式会社", ratio: 2.42 },
  { src: "/webinar-logos/tokai-business-service.webp", name: "東海ビジネスサービス株式会社", ratio: 4.48 },
  { src: "/webinar-logos/heart-technologies.webp", name: "Heart Technologies", ratio: 4.77, boost: 1.25 },
];

/** PCでの表示面積(px²)。スマホでは0.72倍の大きさにする */
const AREA = 8200;

export function LogoMarquee() {
  const items = logos.map((l) => ({ ...l, h: Math.round(Math.sqrt((AREA * (l.boost ?? 1)) / l.ratio)) }));
  return (
    <div className="wb-marquee relative overflow-hidden">
      <style>{`
        @keyframes wb-marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        .wb-marquee-track { animation: wb-marquee 40s linear infinite; }
        .wb-marquee:hover .wb-marquee-track { animation-play-state: paused; }
        @media (prefers-reduced-motion: reduce) { .wb-marquee-track { animation: none; } }
      `}</style>
      <ul className="wb-marquee-track flex w-max items-center">
        {[0, 1].map((copy) =>
          items.map((l) => (
            <li key={`${copy}-${l.src}`} aria-hidden={copy === 1} className="flex h-20 shrink-0 items-center px-7 md:h-24 md:px-12">
              <Image
                src={l.src}
                alt={copy === 0 ? l.name : ""}
                width={Math.round(160 * l.ratio)}
                height={160}
                sizes="300px"
                // 流れて画面に入るため、遅延読み込みにしない(画像は小さい)
                loading="eager"
                className="h-[calc(var(--h)*0.72)] w-auto max-w-none md:h-[var(--h)]"
                style={{ ["--h" as string]: `${l.h}px` }}
              />
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
