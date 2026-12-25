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

/** カード上部に常に見せる、事業ごとの写真 */
const CATEGORY_PHOTOS: Record<string, string> = {
  community: "/photos/securitown/hero-1.webp",
  "ai-security": "/photos/ciso/governance.webp",
  "for-vendors": "/photos/webinar/hero-1.webp",
};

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

        <ul className="mt-12 grid gap-7 md:mt-16 lg:grid-cols-3">
          {categories.map((cat, i) => {
            const Icon = categoryIcons[cat.slug];
            return (
              <li key={cat.slug}>
                <Reveal variant="up" delay={i * 120} className="h-full">
                  <Link
                    href={`${servicesHref}#${cat.slug === "ai-security" ? "security" : cat.slug}`}
                    className="group/card relative flex h-full flex-col overflow-hidden bg-white shadow-card ring-1 ring-ink/10 transition duration-500 ease-expo hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(74,16,32,0.18)] active:translate-y-0"
                  >
                    {/* 写真の帯: 通常は白いモヤ、触れると赤いモヤに変わる */}
                    <span className="relative block aspect-[16/9] shrink-0 overflow-hidden bg-white">
                      <Image
                        src={CATEGORY_PHOTOS[cat.slug]}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 400px, 100vw"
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
                      {Icon ? (
                        <Icon className="absolute bottom-5 right-7 h-12 w-12 text-brand-500 transition-colors duration-500 group-hover/card:text-white group-focus-visible/card:text-white group-active/card:text-white md:right-8" />
                      ) : null}
                    </span>

                    <span className="relative flex flex-1 flex-col px-7 pb-7 pt-7 md:px-8 md:pb-8">
                      <span className="block text-xs font-bold uppercase tracking-[0.2em] text-brand-500">{cat.subtitle}</span>
                      <h3 className="mt-3 flex items-baseline gap-3 font-black leading-snug text-ink">
                        <span className="shrink-0 text-[2.25rem] leading-none lg:text-[1.875rem] xl:text-[2.25rem] tabular-nums text-brand-500">{cat.number}.</span>
                        <span className="min-w-0 text-[clamp(1rem,5.2vw,1.375rem)] tracking-[0.02em] lg:text-[1.05rem] xl:text-[1.375rem]">
                          <CategoryTitle text={cat.title} />
                        </span>
                      </h3>
                      <span className="mt-4 block text-[15px] leading-[1.9] text-ink/75">
                        {cat.summary}
                      </span>

                      {/* この事業に含まれるサービス */}
                      <span className="mt-6 block border-t border-ink/15">
                        {(cat.children ?? []).map((c) => (
                          <span
                            key={c.slug}
                            className="flex items-center gap-3 border-b border-ink/15 py-3 text-sm font-bold leading-snug text-ink"
                          >
                            <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 bg-brand-500" />
                            <span className="min-w-0 flex-1 [word-break:auto-phrase]">{c.title}</span>
                            {c.comingSoon ? (
                              <span className="shrink-0 bg-ink/70 px-2 py-0.5 text-[11px] tracking-[0.1em] text-white">準備中</span>
                            ) : null}
                          </span>
                        ))}
                      </span>

                      <span className="mt-auto flex items-center justify-between pt-7 text-sm font-bold tracking-[0.12em] text-ink">
                        サービスを見る
                        <span
                          aria-hidden="true"
                          className="grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-white transition-transform duration-300 group-hover/card:translate-x-1"
                        >
                          <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                            <path d="M6 3l5 5-5 5" />
                          </svg>
                        </span>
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
