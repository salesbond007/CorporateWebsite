import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { advisoryCategory, communityCategory, eventCategory, serviceCategories, site } from "@/lib/site";
import { SecurityLayersDiagram, ServiceRows } from "@/components/services/SecurityLayers";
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
  const security = serviceCategories[0].services[0];
  const categories = [security, advisoryCategory, communityCategory, eventCategory];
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

      {categories.map((cat, ci) => {
        const items = cat.children ?? [];
        const isSecurity = ci === 0;
        return (
          <section
            key={cat.slug}
            id={isSecurity ? "security" : cat.slug}
            className={`scroll-mt-24 py-20 md:py-28 ${isSecurity ? "bg-white pt-0 md:pt-0" : ci % 2 === 1 ? "bg-[#F7F7F7]" : "bg-white"}`}
          >
            <Container>
              <Reveal variant="none">
                <span
                  aria-hidden="true"
                  className="block h-[2px] w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-[1400ms] ease-expo group-data-[visible=true]/reveal:scale-x-100"
                />
              </Reveal>
              <Reveal variant="up" className="mt-10 grid gap-6 md:mt-14 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] md:gap-16">
                <div>
                  <p className="flex items-baseline gap-3 text-xs font-bold uppercase tracking-[0.24em] text-brand-500">
                    <span className="text-2xl font-black tracking-normal">{cat.number}</span>
                    {cat.subtitle}
                  </p>
                  <h2 className="mt-3 text-[clamp(1.75rem,3.4vw,2.5rem)] font-black tracking-[0.06em] text-ink">{cat.title}</h2>
                </div>
                <p className="text-[clamp(1rem,1.5vw,1.1rem)] font-bold leading-[2.1] tracking-[0.04em] text-ink/80 md:pt-8">{cat.summary}</p>
              </Reveal>

              {isSecurity ? (
                <div className="mt-12 grid items-start gap-12 md:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
                  <div className="lg:sticky lg:top-[calc(50vh-13.75rem)]">
                    <SecurityLayersDiagram layers={items.map((s) => s.layer ?? "")} />
                    <p className="mt-6 text-center text-sm leading-relaxed text-ink/55">
                      企業を中心に、{items.length}つの層で守りを固めます
                    </p>
                  </div>
                  <ServiceRows items={items} locale={locale} />
                </div>
              ) : (
                <div className="mt-12 md:mt-16">
                  <ServiceRows items={items} locale={locale} />
                </div>
              )}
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
