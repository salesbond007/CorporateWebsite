import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { companyRows } from "@/components/company/CompanySection";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { site } from "@/lib/site";
import { localePath } from "@/i18n/path";
import { isLocale } from "@/i18n/config";
import { pageMeta, pageMetadata } from "@/lib/seo";
import Image from "next/image";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isLocale(params.locale)) return {};
  return pageMetadata({
    ...pageMeta.company,
    path: "/company",
    locale: params.locale,
  });
}

const MAP_QUERY = `${site.address.addressJa}`;
const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(MAP_QUERY)}&hl=ja&z=17&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(MAP_QUERY)}`;

/** メンバー */
const members = [
  {
    name: "飯住 孝裕",
    kana: "",
    role: "代表取締役",
    roleEn: "CEO",
    photo: "/photos/members/iizumi.webp",
    formerTitle: "",
    career: [
      "東京電機大学 卒業",
      "株式会社アズームで法人営業に従事",
      "ベンチャーキャピタルからの資金調達を経て、セールスボンド株式会社を設立",
    ],
  },
  {
    name: "岡崎 弘明",
    kana: "オカザキ ヒロアキ",
    role: "顧問",
    roleEn: "ADVISOR",
    photo: "/photos/ciso/okazaki.webp",
    formerTitle: "株式会社帝国データバンクネットコミュニケーション 元代表取締役 社長",
    career: [
      "帝国データバンクグループで情報セキュリティ関連の事業を手がける会社の代表取締役 社長を25年間にわたり務める",
    ],
  },
];

/** 対面での打ち合わせ場所 */
const meetingPlaces = [
  {
    name: "Tokyo Innovation Base",
    postalCode: "100-0005",
    address: "東京都千代田区丸の内3丁目8-3",
    query: "Tokyo Innovation Base 東京都千代田区丸の内3丁目8-3",
    url: "https://tib.metro.tokyo.lg.jp/",
  },
  {
    name: "渋谷駅周辺",
    postalCode: "150-0043",
    address: "東京都渋谷区道玄坂1丁目10 2F-C",
    query: "東京都渋谷区道玄坂1丁目10",
    url: "",
  },
];

export default function CompanyPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "ホーム", url: localePath("/", locale) },
          { name: "会社概要", url: localePath("/company", locale) },
        ])}
      />

      {/* ===== ページ見出し ===== */}
      <section className="relative isolate overflow-hidden bg-white">
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-8 -z-10 select-none whitespace-nowrap text-[clamp(6rem,17vw,16rem)] font-black leading-none tracking-tight text-brand-500/[0.04]"
        >
          Company
        </p>
        <Container className="pb-14 pt-10 md:pb-20 md:pt-16">
          <nav aria-label="パンくずリスト" className="text-xs text-ink/50">
            <Link href={localePath("/", locale)} className="hover:text-ink">
              ホーム
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink/80">会社概要</span>
          </nav>
          <SectionTitle en="Company" ja="会社概要" as="h1" className="mt-12 md:mt-16" />
          <Reveal variant="up" delay={300}>
            <p className="mt-8 max-w-2xl text-[15px] leading-[2] text-ink/75 md:text-base">
              「AI時代のセキュリティに、取り残される会社をなくす」を使命に、企業とセキュリティのプロをつなぐ会社です。
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ===== 会社情報 ===== */}
      <section className="bg-white pb-20 md:pb-28">
        <Container>
          <Reveal variant="none">
            <dl className="border-t-2 border-ink">
              {companyRows.map((row, i) => (
                <div
                  key={row.label}
                  style={{ transitionDelay: `${i * 70}ms` }}
                  className="grid translate-y-4 gap-2 border-b border-ink/15 py-6 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100 sm:grid-cols-[13rem_1fr] sm:gap-8 md:py-7"
                >
                  <dt className="flex items-center gap-3 text-[15px] font-bold tracking-[0.08em] text-ink">
                    <span aria-hidden="true" className="h-5 w-[3px] shrink-0 bg-brand-500" />
                    {row.label}
                  </dt>
                  <dd className="pl-[15px] text-[15px] leading-relaxed tracking-[0.03em] text-ink sm:pl-0">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* ===== メンバー ===== */}
      <section id="member" className="scroll-mt-20 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <SectionTitle en="Member" ja="メンバー" />
          <div className="mt-12 grid gap-8 md:mt-16 md:grid-cols-2 lg:gap-10">
            {members.map((m, i) => (
              <Reveal key={m.name} variant="none" delay={i * 150} className="h-full">
                <article className="flex h-full flex-col bg-white">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECECEC]">
                    <Image
                      src={m.photo}
                      alt={m.name}
                      fill
                      sizes="(max-width:768px) 100vw, 560px"
                      quality={90}
                      className="scale-110 object-cover object-[50%_20%] transition-transform duration-[1600ms] ease-expo group-data-[visible=true]/reveal:scale-100"
                    />
                    {/* 表示時にワインレッドの幕が右へ抜ける */}
                    <span
                      aria-hidden="true"
                      style={{ transitionDelay: `${150 + i * 150}ms` }}
                      className="absolute inset-0 origin-right bg-brand-500 transition-transform duration-1000 ease-expo group-data-[visible=true]/reveal:scale-x-0"
                    />
                    <span className="absolute bottom-0 left-0 bg-brand-500 px-4 py-2 text-xs font-bold tracking-[0.15em] text-white">
                      {m.role}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7 md:p-9">
                    <p className="text-[11px] font-bold tracking-[0.25em] text-brand-500">
                      {m.roleEn}
                    </p>
                    <h3 className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                      <span className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-black tracking-[0.08em] text-ink">
                        {m.name}
                      </span>
                      {m.kana ? (
                        <span className="text-xs font-bold tracking-[0.2em] text-ink/45">
                          {m.kana}
                        </span>
                      ) : null}
                    </h3>
                    {m.formerTitle ? (
                      <p className="mt-4 border-l-[3px] border-brand-500 pl-3 text-sm font-bold leading-relaxed text-ink">
                        {m.formerTitle}
                      </p>
                    ) : null}
                    <ul className="mt-6 space-y-3 border-t border-ink/10 pt-6">
                      {m.career.map((c) => (
                        <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-ink/80">
                          <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-brand-500" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* アクセス(地図) */}
      <section id="access" className="scroll-mt-20 bg-white py-20 md:py-28">
        <Container>
          <SectionTitle en="Access" ja="アクセス" />
          <Reveal
            variant="up"
            className="mt-12 grid border border-ink/10 md:mt-16 md:grid-cols-[1.5fr_1fr]"
          >
            <div className="relative aspect-[4/3] w-full md:aspect-auto md:min-h-[340px]">
              <iframe
                src={mapEmbed}
                title="セールスボンド株式会社の所在地(Google マップ)"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
                allowFullScreen
              />
            </div>
            <div className="flex flex-col justify-center gap-5 p-7 md:p-9">
              <div>
                <p className="text-[13px] font-bold tracking-[0.1em] text-ink/55">
                  所在地
                </p>
                <p className="mt-2 text-[15px] font-bold leading-relaxed text-ink">
                  〒{site.address.postalCode}
                  <br />
                  {site.address.addressJa}
                </p>
              </div>
              <a
                href={mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-fit items-center gap-2 border-b border-ink pb-0.5 text-sm font-bold text-ink transition-colors hover:border-brand-500 hover:text-brand-500"
              >
                Google マップで開く
                <span aria-hidden="true">↗</span>
                <span className="sr-only">(新しいタブで開く)</span>
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 対面での打ち合わせ場所 */}
      <section id="meeting" className="scroll-mt-20 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <SectionTitle en="Meeting Place" ja="対面での打ち合わせ場所" size="sm" />
          <Reveal variant="up" delay={200}>
            <p className="mt-6 text-sm leading-relaxed text-ink-soft md:text-[15px]">
              対面でのお打ち合わせは、次の場所で承ります。
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2 md:gap-8">
            {meetingPlaces.map((m, i) => (
              <Reveal
                key={m.name}
                variant="up"
                delay={i * 120}
                className="h-full"
              >
                <article className="flex h-full flex-col overflow-hidden bg-white">
                  <div className="relative aspect-[4/3] w-full">
                    <iframe
                      src={`https://www.google.com/maps?q=${encodeURIComponent(m.query)}&hl=ja&z=17&output=embed`}
                      title={`${m.name}の地図(Google マップ)`}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="absolute inset-0 h-full w-full border-0"
                      allowFullScreen
                    />
                  </div>
                  <div className="flex flex-1 flex-col gap-3 p-6 md:p-7">
                    <p className="text-xs font-bold tracking-[0.2em] text-brand-500">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h3 className="text-lg font-black text-ink">{m.name}</h3>
                    <p className="text-sm leading-relaxed text-ink-soft">
                      〒{m.postalCode}
                      <br />
                      {m.address}
                    </p>
                    <div className="mt-auto flex flex-wrap gap-6 pt-2">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(m.query)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-b border-ink pb-0.5 text-sm font-bold text-ink transition-colors hover:border-brand-500 hover:text-brand-500"
                      >
                        Google マップで開く
                        <span aria-hidden="true">↗</span>
                        <span className="sr-only">(新しいタブで開く)</span>
                      </a>
                      {m.url ? (
                        <a
                          href={m.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 border-b border-ink pb-0.5 text-sm font-bold text-ink transition-colors hover:border-brand-500 hover:text-brand-500"
                        >
                          施設のサイト
                          <span aria-hidden="true">↗</span>
                          <span className="sr-only">(新しいタブで開く)</span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
