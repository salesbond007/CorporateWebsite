import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { services, site } from "@/lib/site";
import { ServiceTitle } from "@/components/services/ServiceIcons";
import { CommunityFigure, WebinarFigure } from "@/components/services/ServiceFigures";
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

/** サービスごとの色と図。色はページ上部の目次と、各サービスの面でそろえる。図が無いものは写真を出す */
const looks: Record<string, { ground: string; dark?: boolean; Figure?: (p: { className?: string }) => JSX.Element }> = {
  webinar: { ground: "bg-[#DCE8EC]", Figure: WebinarFigure },
  apokomi: { ground: "bg-brand-700", dark: true },
  securitown: { ground: "bg-[#F6EBDC]", Figure: CommunityFigure },
};

export default function ServicesPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;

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
            itemListElement: services.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "Service",
                name: c.title,
                description: c.summary,
                url: `${site.url.replace(/\/$/, "")}${localePath(c.href, locale)}`,
                provider: { "@type": "Organization", name: site.legalName },
                areaServed: { "@type": "Country", name: "日本" },
              },
            })),
          },
        ]}
      />

      {/* ===== ページ見出し ===== */}
      <section className="relative isolate overflow-hidden bg-white">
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

      {/* ===== サービスの目次: 各サービスの面と同じ色で並べる ===== */}
      <nav aria-label="サービスの目次" className="bg-white">
        <ul className="grid md:grid-cols-3">
          {services.map((s) => {
            const look = looks[s.slug];
            return (
              <li key={s.slug} className={`${look.ground} ${look.dark ? "text-white" : "text-ink"}`}>
                <a
                  href={`#${s.slug}`}
                  className="group/idx flex h-full items-center gap-4 px-5 py-6 sm:px-6 md:min-h-[11rem] md:items-end md:px-8 md:py-8"
                >
                  <span className="flex min-w-0 flex-1 items-baseline gap-3 text-lg font-black leading-snug tracking-[0.02em] md:block lg:text-[1.45rem]">
                    <span className="tabular-nums md:mb-2 md:block">{s.number}.</span>
                    <span className="min-w-0">
                      <ServiceTitle text={s.title} />
                    </span>
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    className="h-6 w-6 shrink-0 transition-transform duration-300 group-hover/idx:translate-y-1"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.4"
                  >
                    <path d="M12 3v17M5 13l7 7 7-7" />
                  </svg>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {services.map((s, i) => {
        const look = looks[s.slug];
        return (
          <section
            key={s.slug}
            id={s.slug}
            className={`scroll-mt-16 py-20 md:scroll-mt-20 md:py-28 ${look.ground} ${look.dark ? "text-white" : "text-ink"}`}
          >
            <Container>
              <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
                <Reveal variant="up">
                  <h2 className="flex items-baseline gap-3 font-black leading-[1.35] md:gap-5">
                    <span
                      className={`shrink-0 text-[clamp(2.5rem,6vw,4.5rem)] leading-none tabular-nums ${look.dark ? "text-[#F2B45F]" : "text-brand-500"}`}
                    >
                      {s.number}.
                    </span>
                    <span className="min-w-0 text-[clamp(1.35rem,3vw,2.35rem)] tracking-[0.02em]">
                      <ServiceTitle text={s.title} />
                    </span>
                  </h2>
                  <p className={`mt-7 max-w-[34em] text-base font-medium leading-[2.05] md:text-[17px] ${look.dark ? "text-white/85" : "text-ink/80"}`}>
                    {s.summary}
                  </p>
                  <Link
                    href={localePath(s.href, locale)}
                    className={`group mt-10 inline-flex h-14 w-full items-center justify-between gap-8 px-8 text-[15px] font-bold tracking-[0.08em] transition-colors sm:w-auto ${
                      look.dark ? "bg-white text-ink hover:bg-[#F2B45F]" : "bg-brand-500 text-white hover:bg-brand-600"
                    }`}
                  >
                    詳しく見る
                    <span className="sr-only">（{s.title}）</span>
                    <svg
                      viewBox="0 0 16 16"
                      aria-hidden="true"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    >
                      <path d="M6 3l5 5-5 5" />
                    </svg>
                  </Link>
                </Reveal>
                <Reveal variant="fade" delay={150} className={i % 2 === 1 ? "lg:order-first" : undefined}>
                  {look.Figure ? (
                    <look.Figure className="mx-auto h-auto w-full max-w-[520px]" />
                  ) : (
                    <span className="relative block aspect-[3/2] w-full overflow-hidden">
                      <Image src={s.photo} alt="" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
                    </span>
                  )}
                </Reveal>
              </div>
            </Container>
          </section>
        );
      })}

      {/* ===== お問い合わせ ===== */}
      <section className="bg-ink py-16 text-white md:py-20">
        <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="text-xl font-black tracking-[0.04em] md:text-2xl">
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
