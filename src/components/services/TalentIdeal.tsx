import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { NUM_FONT } from "./TalentSectionTitle";

/*
 * セキュリティ人材LP「時間も報酬も 納得できる働き方を」。
 * 斜めに切ったパネルに写真、反対側に番号と「こうしたい」を置き、左右交互に並べる。
 */

/* ------------------------------------------------------------ 本体 */

const items = [
  {
    no: "01",
    lead: "本業での経験を活かし、",
    mark: "副業として",
    rest: "セキュリティ案件に携わりたい",
    img: "/services/security-talent/ideal-01.webp",
    pos: "object-[40%_45%]",
    alt: "自宅のデスクでノートパソコンに向かうエンジニア",
  },
  {
    no: "02",
    lead: "フリーランスとして独立し",
    mark: "収入の向上",
    rest: "を実現したい",
    img: "/services/security-talent/ideal-02.webp",
    pos: "object-[55%_50%]",
    alt: "右肩上がりのグラフが表示されたノートパソコンとホワイトボード",
  },
  {
    no: "03",
    lead: "培ってきた知見を活かし",
    mark: "セキュリティの専門性",
    rest: "を発揮したい",
    img: "/services/security-talent/ideal-03.webp",
    pos: "object-[50%_35%]",
    alt: "ノートパソコンを囲んで話し合うチーム",
  },
];

export function TalentIdeal() {
  return (
    <div className="relative">
      <Reveal variant="up" className="text-center">
        <h2 className="text-[clamp(1.9rem,5vw,3.1rem)] font-black leading-[1.4] tracking-[0.06em] text-ink">
          時間も報酬も
          <br />
          納得できる働き方を
        </h2>
      </Reveal>

      <ol className="mt-12 md:mt-16">
        {items.map((it, i) => {
          const right = i % 2 === 1;
          return (
            <li key={it.no} className={i > 0 ? "mt-10 border-t border-dotted border-ink/20 pt-10 md:mt-12 md:pt-12" : ""}>
              <div className="mx-auto grid max-w-xl items-center gap-6 lg:max-w-none lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-12">
                {/* イラスト(斜めに切ったパネル) */}
                <Reveal variant="fade" className={`${right ? "lg:order-2" : ""}`}>
                  <div
                    className={`relative aspect-[16/9] overflow-hidden bg-[#EEEEEE] lg:aspect-[2/1] ${
                      right
                        ? "[clip-path:polygon(6%_0,100%_0,100%_100%,0_100%)]"
                        : "[clip-path:polygon(0_0,100%_0,94%_100%,0_100%)]"
                    }`}
                  >
                    <Image
                      src={it.img}
                      alt={it.alt}
                      fill
                      sizes="(min-width: 1024px) 34rem, 100vw"
                      className={`scale-110 object-cover transition-transform duration-[1800ms] ease-out group-data-[visible=true]/reveal:scale-100 ${it.pos}`}
                    />
                    {/* 表示時に幕が横へ抜けて写真が現れる */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 bg-[#F5F5F5] transition-transform duration-[900ms] ease-[cubic-bezier(.7,0,.25,1)] group-data-[visible=true]/reveal:scale-x-0 ${
                        right ? "origin-left" : "origin-right"
                      }`}
                    />
                  </div>
                </Reveal>

                {/* 文章 */}
                <Reveal variant="up" delay={150} className={`${right ? "lg:order-1 lg:justify-self-end" : ""}`}>
                  <div className={`relative ${right ? "pl-24 md:pl-32" : "pr-24 md:pr-32"}`}>
                    <span
                      aria-hidden="true"
                      className={`${NUM_FONT} pointer-events-none absolute top-1/2 -translate-y-1/2 select-none text-[3.75rem] leading-none text-ink/15 opacity-0 transition-all delay-500 duration-700 group-data-[visible=true]/reveal:translate-x-0 group-data-[visible=true]/reveal:opacity-100 md:text-[5rem] ${
                        right ? "left-0 -translate-x-4" : "right-0 translate-x-4"
                      }`}
                    >
                      {it.no}
                    </span>
                    <p className="relative text-[clamp(1.05rem,2vw,1.3rem)] font-bold leading-[2] tracking-[0.06em] text-ink [word-break:auto-phrase]">
                      <span className="sr-only">{it.no}. </span>
                      {it.lead}
                      <br />
                      <span className="relative isolate mr-2 inline-block px-4 py-0.5 text-white">
                        {/* マーカーを引くように帯が伸びる */}
                        <span
                          aria-hidden="true"
                          className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-brand-500 transition-transform delay-300 duration-700 ease-out group-data-[visible=true]/reveal:scale-x-100"
                        />
                        {it.mark}
                      </span>
                      <span className="inline-block">{it.rest}</span>
                    </p>
                  </div>
                </Reveal>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
