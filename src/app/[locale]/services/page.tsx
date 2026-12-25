import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { communityCategory, serviceCategories, site, vendorCategory, type Service } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import { SecurityLayersDiagram } from "@/components/services/SecurityLayers";
import { CategoryTitle, categoryIcons } from "@/components/services/CategoryIcons";
import { localePath } from "@/i18n/path";
import { isLocale } from "@/i18n/config";
import { pageMeta, pageMetadata } from "@/lib/seo";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isLocale(params.locale)) return {};
  return pageMetadata({
    ...pageMeta.services,
    path: "/services",
    locale: params.locale,
  });
}

/** ページ内リンクの名前(セキュリティ対策事業は以前から #security) */
function anchorOf(cat: Service) {
  return cat.slug === "ai-security" ? "security" : cat.slug;
}

/** サービスのカード。専用ページがあればリンク、準備中ならリンクなしで「準備中」と出す */
function ServiceCard({ service: s, locale }: { service: Service; locale: Locale }) {
  const inner = (
    <>
      <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1 bg-brand-500" />
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-ink/45">
          <span className="text-brand-500">Service {s.number}</span>
          {s.subtitle}
          {s.comingSoon ? (
            <span className="bg-ink/70 px-2.5 py-1 text-[11px] tracking-[0.12em] text-white">準備中</span>
          ) : null}
        </span>
        <h3 className="mt-3 text-[1.35rem] font-black leading-snug tracking-[0.03em] text-ink [word-break:auto-phrase] md:text-[1.6rem]">
          {s.title}
        </h3>
        <span className="mt-3 block text-base leading-[1.9] text-ink/65">{s.summary}</span>
      </span>
      {s.href ? (
        <span
          aria-hidden="true"
          className="hidden h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-ink text-ink transition-colors sm:grid group-hover/card:border-brand-500 group-hover/card:bg-brand-500 group-hover/card:text-white md:h-14 md:w-14"
        >
          <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
            <path d="M6 3l5 5-5 5" />
          </svg>
        </span>
      ) : null}
    </>
  );
  const cls = "relative flex items-center gap-6 border border-ink/10 bg-white py-7 pl-7 pr-5 md:gap-8 md:py-9 md:pl-10 md:pr-8";
  if (s.href && !s.comingSoon) {
    return (
      <Link href={localePath(s.href, locale)} className={`group/card ${cls} transition-colors hover:border-brand-500`}>
        {inner}
      </Link>
    );
  }
  return <div className={`${cls} ${s.comingSoon ? "border-dashed bg-white/60" : ""}`}>{inner}</div>;
}

export default function ServicesPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const security = serviceCategories[0].services[0];
  const categories = [communityCategory, security, vendorCategory];
  const allChildren = categories.flatMap((c) => c.children ?? []);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "ホーム", url: localePath("/", locale) },
            { name: "サービス一覧", url: localePath("/services", locale) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "セールスボンド株式会社のサービス一覧",
            itemListElement: allChildren.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: c.title,
                description: c.summary,
                url: `${site.url.replace(/\/$/, "")}${localePath(c.href ?? `/services#${c.slug}`, locale)}`,
                provider: { "@type": "Organization", name: site.legalName },
                areaServed: { "@type": "Country", name: "日本" },
              },
            })),
          },
        ]}
      />

      {/* ===== ページ見出し ===== */}
      <section className="relative isolate overflow-hidden bg-white">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-8 -z-10 select-none whitespace-nowrap text-[clamp(6rem,17vw,16rem)] font-black leading-none tracking-tight text-brand-500/[0.04]"
        >
          Service
        </p>
        <Container className="pb-10 pt-10 md:pb-14 md:pt-16">
          <nav aria-label="パンくずリスト" className="text-xs text-ink/50">
            <Link href={localePath("/", locale)} className="hover:text-ink">
              ホーム
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink/80">サービス一覧</span>
          </nav>
          <SectionTitle en="Service" ja="サービス一覧" as="h1" className="mt-12 md:mt-16" />
        </Container>
      </section>

      {/* ===== 事業の目次 ===== */}
      <nav aria-label="事業の一覧" className="bg-white pb-16 md:pb-24">
        <Container>
          <ul className="grid gap-px border border-ink/10 bg-ink/10 sm:grid-cols-3">
            {categories.map((cat) => {
              const Icon = categoryIcons[cat.slug];
              return (
                <li key={cat.slug} className="bg-white">
                  <a
                    href={`#${anchorOf(cat)}`}
                    className="group/idx flex h-full items-center gap-4 px-6 py-6 transition-colors hover:bg-brand-500 md:px-8 md:py-7"
                  >
                    <span className="text-3xl font-black tabular-nums leading-none text-brand-500 transition-colors group-hover/idx:text-white">
                      {cat.number}
                    </span>
                    <span className="min-w-0 flex-1 text-base font-black leading-snug tracking-[0.04em] text-ink transition-colors group-hover/idx:text-white md:text-lg">
                      <CategoryTitle text={cat.title} />
                    </span>
                    {Icon ? <Icon className="h-9 w-9 shrink-0 text-ink/50 transition-colors group-hover/idx:text-white" /> : null}
                  </a>
                </li>
              );
            })}
          </ul>
        </Container>
      </nav>

      {categories.map((cat, ci) => {
        const items = cat.children ?? [];
        const isSecurity = cat === security;
        const Icon = categoryIcons[cat.slug];
        return (
          <section
            key={cat.slug}
            id={anchorOf(cat)}
            className={`scroll-mt-24 py-20 md:py-28 ${ci % 2 === 0 ? "bg-[#F7F7F7]" : "bg-white"}`}
          >
            <Container>
              <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
                {/* 事業(ジャンル)の見出し: 大きな番号と事業名 */}
                <div className="lg:sticky lg:top-28">
                  <Reveal variant="up">
                    <p className="flex items-center gap-4">
                      <span className="text-[4.5rem] font-black leading-none tabular-nums text-brand-500 md:text-[5.5rem]">{cat.number}</span>
                      <span className="h-px flex-1 bg-ink/20" aria-hidden="true" />
                      {Icon ? <Icon className="h-12 w-12 shrink-0 text-ink/60" /> : null}
                    </p>
                    <p className="mt-6 text-xs font-bold uppercase tracking-[0.28em] text-brand-500">{cat.subtitle}</p>
                    <h2 className="mt-3 text-[clamp(1.9rem,3.6vw,2.75rem)] font-black leading-[1.35] tracking-[0.04em] text-ink">
                      <CategoryTitle text={cat.title} />
                    </h2>
                    <p className="mt-6 text-base font-bold leading-[2] tracking-[0.03em] text-ink/70">{cat.summary}</p>
                  </Reveal>
                  {isSecurity ? (
                    <div className="mx-auto mt-10 hidden max-w-[300px] lg:block">
                      <SecurityLayersDiagram layers={items.map((s) => s.layer ?? "")} />
                    </div>
                  ) : null}
                </div>

                {/* 各サービス: カードで見せる */}
                <ul className="grid gap-5">
                  {items.map((s, i) => (
                    <li key={s.slug} id={s.slug} className="scroll-mt-28">
                      <Reveal variant="up" delay={i * 120}>
                        <ServiceCard service={s} locale={locale} />
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </div>
            </Container>
          </section>
        );
      })}

      {/* ===== お問い合わせ ===== */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold tracking-[0.3em] text-white/60">CONTACT</p>
            <p className="mt-3 text-xl font-black tracking-[0.04em] md:text-2xl">
              どのサービスが合うか、まずはご相談ください。
            </p>
          </div>
          <Link
            href={localePath("/contact", locale)}
            className="group inline-flex h-14 items-center gap-3 bg-brand-500 px-9 text-sm font-bold tracking-[0.08em] text-white transition-colors hover:bg-brand-600"
          >
            お問い合わせ
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Container>
      </section>
    </>
  );
}
