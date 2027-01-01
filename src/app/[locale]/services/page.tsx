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
import { CategoryTitle } from "@/components/services/CategoryIcons";
import { HazePhoto } from "@/components/services/HazePhoto";
import { CommunityFigure, ShieldFigure, WebinarFigure } from "@/components/services/ServiceFigures";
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

/** 事業ごとの色と図。色はページ上部の目次と、各事業の面でそろえる */
const looks: Record<
  string,
  { ground: string; dark?: boolean; Figure: (p: { className?: string }) => JSX.Element; figureFirst?: boolean }
> = {
  community: { ground: "bg-[#F6EBDC]", Figure: CommunityFigure },
  "ai-security": { ground: "bg-brand-700", dark: true, Figure: ShieldFigure, figureFirst: true },
  "for-vendors": { ground: "bg-[#DCE8EC]", Figure: WebinarFigure },
};

/** サービスごとの写真。無いもの(準備中のYOJIN)は文字だけの面にする */
const photos: Record<string, string> = {
  securitown: "/photos/securitown/hero-1.webp",
  ciso: "/services/security-talent/ideal-01.webp",
  scs: "/photos/ciso/governance.webp",
  webinar: "/photos/webinar/hero-1.webp",
  apokomi: "/services/apokomi/hero.webp",
};

/** サービスのカード。専用ページがあればリンク、なければリンクなし。wide は写真を横に置く */
function ServiceCard({ service: s, locale, wide }: { service: Service; locale: Locale; wide?: boolean }) {
  const linked = Boolean(s.href && !s.comingSoon);
  const media = wide ? "aspect-[16/9] md:aspect-auto md:w-1/2" : "aspect-[16/9]";
  const inner = (
    <>
      {photos[s.slug] ? (
        <HazePhoto src={photos[s.slug]} sizes="(min-width: 768px) 600px, 100vw" className={media} />
      ) : (
        <span aria-hidden="true" className={`flex shrink-0 items-end bg-[#F2B45F] px-7 pb-5 md:px-9 ${media}`}>
          <span className="text-[clamp(3.5rem,8vw,6.5rem)] font-black leading-[0.8] tracking-[-0.04em] text-ink">
            {s.title.split("｜")[0]}
          </span>
        </span>
      )}
      <span className={`flex flex-1 flex-col px-7 py-8 md:px-9 md:py-9 ${wide ? "md:justify-center md:py-14" : ""}`}>
        {s.layer || s.comingSoon ? (
          <span className="mb-3 flex">
            <span
              className={`px-2.5 py-1 text-[13px] font-bold ${
                s.comingSoon ? "bg-ink/70 text-white" : s.layer === "人材" ? "bg-[#F2B45F] text-ink" : "bg-brand-400 text-white"
              }`}
            >
              {s.comingSoon ? "準備中" : s.layer}
            </span>
          </span>
        ) : null}
        <h3 className="text-[1.4rem] font-black leading-snug tracking-[0.02em] text-ink [word-break:auto-phrase] md:text-[1.7rem]">
          {s.title}
        </h3>
        <span className="mt-4 block text-base leading-[1.9] text-ink/75">{s.summary}</span>
        {linked ? (
          <span className="mt-auto flex items-center justify-between pt-8 text-[15px] font-bold text-ink">
            詳しく見る
            <span
              aria-hidden="true"
              className="grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-white transition-transform duration-300 group-hover/card:translate-x-1"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M6 3l5 5-5 5" />
              </svg>
            </span>
          </span>
        ) : null}
      </span>
    </>
  );
  const cls = `flex h-full flex-col overflow-hidden bg-white ${wide ? "md:flex-row" : ""}`;
  return linked ? (
    <Link
      href={localePath(s.href!, locale)}
      className={`group/card ${cls} transition duration-500 ease-expo hover:-translate-y-1.5 hover:shadow-[0_24px_50px_rgba(29,5,11,0.22)] active:translate-y-0`}
    >
      {inner}
    </Link>
  ) : (
    <div className={cls}>{inner}</div>
  );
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

      {/* ===== 事業の目次: 各事業の面と同じ色で並べる ===== */}
      <nav aria-label="事業の一覧" className="bg-white">
        <ul className="grid md:grid-cols-3">
          {categories.map((cat) => {
            const look = looks[cat.slug];
            return (
              <li key={cat.slug} className={`${look.ground} ${look.dark ? "text-white" : "text-ink"}`}>
                <a
                  href={`#${anchorOf(cat)}`}
                  className="group/idx flex h-full items-center gap-4 px-5 py-6 sm:px-6 md:min-h-[11rem] md:items-end md:px-8 md:py-8"
                >
                  <span className="min-w-0 flex-1 text-lg font-black leading-snug tracking-[0.02em] lg:text-[1.45rem]">
                    <span className="mr-3 tabular-nums md:mb-2 md:block">{cat.number}.</span>
                    <CategoryTitle text={cat.title} />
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

      {categories.map((cat) => {
        const items = cat.children ?? [];
        const look = looks[cat.slug];
        return (
          <section
            key={cat.slug}
            id={anchorOf(cat)}
            className={`scroll-mt-16 py-20 md:scroll-mt-20 md:py-28 ${look.ground} ${look.dark ? "text-white" : "text-ink"}`}
          >
            <Container>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal variant="up">
                  <h2 className="flex items-baseline gap-3 font-black leading-[1.35] md:gap-5">
                    <span
                      className={`shrink-0 text-[clamp(2.5rem,6vw,4.5rem)] leading-none tabular-nums ${look.dark ? "text-[#F2B45F]" : "text-brand-500"}`}
                    >
                      {cat.number}.
                    </span>
                    <span className="min-w-0 text-[clamp(1.35rem,3vw,2.35rem)] tracking-[0.02em]">
                      <CategoryTitle text={cat.title} />
                    </span>
                  </h2>
                  <p className={`mt-7 max-w-[34em] text-base font-medium leading-[2.05] md:text-[17px] ${look.dark ? "text-white/85" : "text-ink/80"}`}>
                    {cat.summary}
                  </p>
                </Reveal>
                <Reveal variant="fade" delay={150} className={look.figureFirst ? "lg:order-first" : undefined}>
                  <look.Figure className="mx-auto h-auto w-full max-w-[520px]" />
                </Reveal>
              </div>

              <ul className={`mt-14 grid gap-6 md:mt-20 md:gap-8 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
                {items.map((s, i) => (
                  <li key={s.slug} id={s.slug} className="scroll-mt-28">
                    <Reveal variant="up" delay={i * 120} className="h-full">
                      <ServiceCard service={s} locale={locale} wide={items.length === 1} />
                    </Reveal>
                  </li>
                ))}
              </ul>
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
