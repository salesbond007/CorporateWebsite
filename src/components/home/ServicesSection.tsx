import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CategoryTitle, categoryIcons } from "@/components/services/CategoryIcons";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import { communityCategory, serviceCategories, vendorCategory } from "@/lib/site";

type Props = { locale: Locale };

/**
 * カードを押した(ホバーした)ときに敷く写真。トップ(Hero)の背景の3枚目と同じもので、
 * カードごとに違う部分を見せる。
 */
const CARD_PHOTO = "/hero/slide-3.png";
const CARD_PHOTO_POSITIONS = ["12% 50%", "55% 50%", "95% 50%"];

/** トップページのサービス。3つの事業(ジャンル)だけを並べ、詳しくはサービス一覧ページへ。 */
export function ServicesSection({ locale }: Props) {
  const categories = [communityCategory, serviceCategories[0].services[0], vendorCategory];
  const servicesHref = localePath("/services", locale);

  return (
    <section id="services" className="relative isolate scroll-mt-20 overflow-x-clip bg-white py-24 md:py-36">
      <Container>
        <SectionTitle en="Services" ja="サービス" />
        <Reveal variant="none">
          <span
            aria-hidden="true"
            className="mt-8 block h-[2px] w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-[1400ms] ease-expo group-data-[visible=true]/reveal:scale-x-100 md:mt-10"
          />
        </Reveal>

        <ul className="mt-12 grid gap-px border border-ink/10 bg-ink/10 md:mt-16 md:grid-cols-3">
          {categories.map((cat, i) => {
            const Icon = categoryIcons[cat.slug];
            return (
              <li key={cat.slug} className="bg-white">
                <Reveal variant="up" delay={i * 120} className="h-full">
                  <Link
                    href={`${servicesHref}#${cat.slug === "ai-security" ? "security" : cat.slug}`}
                    className="group/card relative flex h-full flex-col overflow-hidden px-7 pb-8 pt-9 [perspective:900px] md:min-h-[360px] md:px-9 md:pb-10 md:pt-11"
                  >
                    {/* 奥行きをつけて傾けた写真 + 白いモヤ */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 [transform-style:preserve-3d] group-hover/card:opacity-100 group-focus-visible/card:opacity-100 group-active/card:opacity-100 group-active/card:duration-150"
                    >
                      <span className="absolute inset-0 transition-transform duration-[1200ms] ease-expo [transform:rotateY(-24deg)_scale(1.65)] group-hover/card:[transform:rotateY(-12deg)_scale(1.35)] group-focus-visible/card:[transform:rotateY(-12deg)_scale(1.35)] group-active/card:[transform:rotateY(-12deg)_scale(1.35)]">
                        <Image
                          src={CARD_PHOTO}
                          alt=""
                          fill
                          sizes="800px"
                          className="object-cover"
                          style={{ objectPosition: CARD_PHOTO_POSITIONS[i] }}
                        />
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/55 to-white/80 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 group-focus-visible/card:opacity-100 group-active/card:opacity-100 group-active/card:duration-150"
                    />

                    <span className="relative flex items-start justify-between">
                      <span className="text-[3.5rem] font-black leading-none tabular-nums text-brand-500 md:text-[4.5rem]">
                        {cat.number}
                      </span>
                      {Icon ? (
                        <Icon className="h-12 w-12 text-ink/70 transition-colors group-hover/card:text-ink group-active/card:text-ink md:h-14 md:w-14" />
                      ) : null}
                    </span>
                    <span className="relative mt-10 block text-xs font-bold uppercase tracking-[0.24em] text-ink/45 transition-colors group-hover/card:text-ink/80 group-active/card:text-ink/80 md:mt-auto">
                      {cat.subtitle}
                    </span>
                    <h3 className="relative mt-3 text-[1.6rem] font-black leading-snug tracking-[0.04em] text-ink md:text-[1.75rem]">
                      <CategoryTitle text={cat.title} />
                    </h3>
                    <span className="relative mt-7 flex items-center justify-between border-t border-ink/10 pt-5 text-sm font-bold tracking-[0.12em] text-ink transition-colors group-hover/card:border-ink/30 group-active/card:border-ink/30">
                      サービスを見る
                      <span
                        aria-hidden="true"
                        className="grid h-10 w-10 place-items-center rounded-full border-[1.5px] border-current transition-transform duration-300 group-hover/card:translate-x-1"
                      >
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path d="M6 3l5 5-5 5" />
                        </svg>
                      </span>
                    </span>
                  </Link>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal variant="up" className="mt-14 flex justify-center md:mt-20">
          <Link
            href={servicesHref}
            className="group inline-flex h-14 w-full items-center justify-center gap-6 bg-ink px-9 text-[15px] font-bold tracking-[0.08em] text-white transition-colors hover:bg-brand-500 sm:w-auto"
          >
            サービス一覧を見る
            <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-white text-ink">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M6 3l5 5-5 5" />
              </svg>
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
