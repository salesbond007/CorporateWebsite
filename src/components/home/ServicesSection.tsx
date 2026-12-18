import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { localePath } from "@/i18n/path";
import { serviceCategories, type Service } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

/*
 * トップページ「Services / サービス」。
 * セキュリティ対策事業のラインナップを並べる。専用ページ(LP)のあるサービスだけ押せる。
 */

function Arrow() {
  return (
    <span
      aria-hidden="true"
      className="grid h-10 w-10 shrink-0 place-items-center border border-current transition-colors duration-300 group-hover:bg-brand-500 group-hover:text-white"
    >
      →
    </span>
  );
}

function Card({ s, locale, featured = false }: { s: Service; locale: Locale; featured?: boolean }) {
  const body = (
    <>
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-700 ease-expo group-hover:scale-x-100"
      />
      {featured && s.image ? (
        <span className="relative block aspect-[16/9] overflow-hidden">
          <Image
            src={s.image}
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover transition-transform duration-1000 ease-expo group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-[linear-gradient(to_top,rgba(26,26,26,0.55),transparent_60%)]" />
          <span className="absolute bottom-4 left-5 bg-brand-500 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-white">
            専用ページあり
          </span>
        </span>
      ) : null}
      <span className={`flex flex-1 flex-col ${featured ? "p-7 md:p-9" : "p-7"}`}>
        <span className="flex items-baseline gap-3">
          <span className="text-sm font-black tracking-[0.16em] text-brand-500">{s.number}</span>
          <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40">{s.subtitle}</span>
        </span>
        <span className={`mt-3 block font-black tracking-[0.06em] text-ink ${featured ? "text-[clamp(1.6rem,2.6vw,2.1rem)]" : "text-[1.2rem] leading-snug"}`}>
          {s.title}
        </span>
        <span className="mt-4 block flex-1 text-[14.5px] leading-[1.95] tracking-[0.04em] text-ink/70">{s.summary}</span>
        {s.href ? (
          <span className="mt-6 flex items-center justify-between gap-4 text-sm font-bold tracking-[0.08em] text-ink">
            詳しく見る
            <Arrow />
          </span>
        ) : null}
      </span>
    </>
  );

  const cls = `group relative flex h-full flex-col overflow-hidden border border-ink/10 bg-white transition-all duration-500 ease-expo ${
    s.href ? "hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(122,30,53,0.35)]" : ""
  }`;

  return s.href ? (
    <Link href={localePath(s.href, locale)} className={cls}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}

export function ServicesSection({ locale }: Props) {
  const category = serviceCategories[0].services[0];
  const items = category.children ?? [];
  const [featured, ...rest] = items;

  return (
    <section id="services" className="relative isolate scroll-mt-20 overflow-hidden bg-[#F7F7F7] py-24 md:py-36">
      <Container>
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionTitle en="Services" ja="サービス" />
          <Reveal variant="up" delay={200} className="max-w-md">
            <p className="text-lg font-black tracking-[0.08em] text-ink">{category.title}</p>
            <p className="mt-3 text-[15px] leading-[2] tracking-[0.04em] text-ink/70">{category.summary}</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:mt-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-6">
          {featured ? (
            <Reveal variant="up" className="h-full">
              <Card s={featured} locale={locale} featured />
            </Reveal>
          ) : null}
          <div className="grid gap-5 sm:grid-cols-2 lg:gap-6">
            {rest.map((s, i) => (
              <Reveal key={s.slug} variant="up" delay={120 + i * 100} className="h-full">
                <Card s={s} locale={locale} />
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal variant="up" className="mt-14 flex justify-center">
          <Link
            href={localePath("/services", locale)}
            className="group inline-flex h-14 items-center gap-6 bg-brand-500 px-9 text-[15px] font-bold tracking-[0.08em] text-white transition-colors hover:bg-brand-600"
          >
            サービス一覧を見る
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
