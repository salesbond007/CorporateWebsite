import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { serviceCategories, site } from "@/lib/site";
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

export default function ServicesPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const categories = serviceCategories.flatMap((c) => c.services);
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
        <Container className="pb-16 pt-10 md:pb-24 md:pt-16">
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

      {categories.map((cat) => (
        <section key={cat.slug} id="security" className="scroll-mt-24 bg-white pb-24 md:pb-32">
          <Container>
            <Reveal variant="up" className="grid gap-6 border-t-2 border-ink pt-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-16 md:pt-14">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-brand-500">{cat.subtitle}</p>
                <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black tracking-[0.06em] text-ink">{cat.title}</h2>
              </div>
              <p className="text-[clamp(1rem,1.5vw,1.1rem)] leading-[2.1] tracking-[0.04em] text-ink/75 md:pt-6">{cat.summary}</p>
            </Reveal>

            <ol className="mt-14 md:mt-20">
              {(cat.children ?? []).map((ch, i) => {
                const row = (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 h-px w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-1000 ease-expo group-data-[visible=true]/reveal:scale-x-100"
                    />
                    <span className="flex items-baseline gap-4 md:block">
                      <span className="block text-[clamp(2.5rem,5vw,4rem)] font-black leading-none tracking-[-0.02em] text-brand-500">
                        {ch.number}
                      </span>
                      <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-ink/40 md:mt-3">{ch.subtitle}</span>
                    </span>
                    <span className="block">
                      <span className="flex flex-wrap items-center gap-3">
                        <span className="text-[clamp(1.3rem,2.4vw,1.75rem)] font-black leading-snug tracking-[0.05em] text-ink transition-colors group-hover/row:text-brand-500">
                          {ch.title}
                        </span>
                        {ch.href ? (
                          <span className="bg-brand-500 px-2.5 py-1 text-[11px] font-bold tracking-[0.12em] text-white">専用ページあり</span>
                        ) : null}
                      </span>
                      <span className="mt-4 block max-w-2xl text-[15px] leading-[2] tracking-[0.04em] text-ink/70">{ch.summary}</span>
                    </span>
                    {ch.href ? (
                      <span
                        aria-hidden="true"
                        className="hidden h-14 w-14 shrink-0 place-items-center self-center border border-ink/20 text-lg text-ink transition-colors duration-300 group-hover/row:border-brand-500 group-hover/row:bg-brand-500 group-hover/row:text-white md:grid"
                      >
                        →
                      </span>
                    ) : (
                      <span aria-hidden="true" className="hidden md:block" />
                    )}
                  </>
                );
                const cls =
                  "group/row relative grid gap-5 py-10 md:grid-cols-[9rem_minmax(0,1fr)_3.5rem] md:gap-10 md:py-12";
                return (
                  <li key={ch.slug} id={ch.slug} className="scroll-mt-24 border-b border-ink/10">
                    <Reveal variant="up" delay={i * 80}>
                      {ch.href ? (
                        <Link href={localePath(ch.href, locale)} className={`${cls} transition-colors hover:bg-[#FAFAFA]`}>
                          {row}
                        </Link>
                      ) : (
                        <div className={cls}>{row}</div>
                      )}
                    </Reveal>
                  </li>
                );
              })}
            </ol>
          </Container>
        </section>
      ))}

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
