import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HeroBackground } from "@/components/webinar/HeroBackground";
import { CoHostDiagram, CostChart, CostLegend, ReasonIcon1, ReasonIcon2, ReasonIcon3 } from "@/components/webinar/Graphics";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { localePath } from "@/i18n/path";
import { isLocale, type Locale } from "@/i18n/config";

const PATH = "/services/webinar";

/**
 * 「無料で相談する」ボタン(ファーストビュー・料金・お問い合わせの3か所)のリンク先。
 * 相談フォームのURLが決まったら、ここに入れる(例: "https://forms.example.com/xxxx")。
 * 空のあいだは、サイトのお問い合わせページへつなぐ。
 */
const CONSULT_URL = "";

function consultHref(locale: Locale) {
  return CONSULT_URL || localePath("/contact", locale);
}

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isLocale(params.locale)) return {};
  return pageMetadata({
    ...pageMeta.webinar,
    path: PATH,
    locale: params.locale,
  });
}

/* ------------------------------------------------------------------ 原稿 */

const fv = {
  label: "AI・セキュリティ商材向け リード獲得サービス",
  description: "企画も集客も運営も、すべてお任せ。成果報酬型のウェビナー開催サービスです。",
  points: ["初期費用0円", "月額費用0円", "毎月4社限定"],
};

const problems = [
  "営業代行に固定費を払ったが、成果が出なかった",
  "広告のクリック単価が上がり、獲得単価が合わない",
  "自社でセミナーを開いても、人が集まらない",
  "リードは取れても、個人や対象外の人が多い",
];

const reasons = [
  {
    title: "お支払いは、有効なリードの分だけ",
    body: "個人、フリーランス、フリーアドレスの申込は請求しません。",
  },
  {
    title: "AI・DX・セキュリティに興味のある担当者に絞って集客",
    body: "テーマを絞って開催し、関心のある企業担当者を集めます。",
  },
  {
    title: "企画から運営まで、まとめてお任せ",
    body: "御社にお願いするのは、企画の打ち合わせとご登壇だけです。",
  },
];

const online = [
  "企画、集客、当日の運営、リストの納品を含みます",
  "初期費用、月額費用は0円です",
  "単価は開催内容や対象の条件により異なり、開催前に確定します",
];
const offline = ["会場、人数、内容に合わせてご提案します"];

const WINE = "#7A1E35";
const reasonIcons = [ReasonIcon1, ReasonIcon2, ReasonIcon3];

/** サービス概要 */
const overview = {
  lead: "御社の商材に合わせたテーマで、弊社と御社の共催セミナーを開催します。AI・セキュリティに関心のある企業担当者を集め、申込者のリストを御社にお渡しします。お支払いは、有効なリードの分だけです。",
  client: { label: "御社にお願いすること", title: "この2つだけ", items: ["企画の打ち合わせ", "セミナーでのご登壇"] },
  us: {
    label: "セールスボンドが担当すること",
    title: "企画・集客・運営・納品",
    items: ["テーマと構成の設計", "告知ページの作成とご案内", "当日の司会と配信", "リストの納品"],
  },
};

/** 過去の開催例(画像は告知バナー。16:9にそろえて表示する) */
const cases = [
  {
    image: "/photos/webinar/case-1.webp",
    partner: "iYell株式会社（いえーる）との共催",
    title: "AI活用×情報セキュリティ 全社で使いこなす組織のつくり方",
  },
  {
    image: "/photos/webinar/case-2.webp",
    partner: "株式会社FCEとの共催",
    title: "AI組織活用でつまずく企業の共通点",
  },
  {
    image: "/photos/webinar/case-3.webp",
    partner: "東海ビジネスサービス株式会社との共催",
    title: "中小企業が今取り組むべき『AI活用』と『SCS評価制度』ウェビナー",
  },
];

const flow = [
  { title: "ご相談", body: "開拓したい担当者と、ご紹介したい商材を伺います。" },
  { title: "企画", body: "テーマと構成を一緒に決めます。設計は弊社が行います。" },
  { title: "集客", body: "告知ページの作成からご案内まで、弊社が担当します。" },
  { title: "開催", body: "司会と配信は弊社が担当します。御社はご登壇ください。" },
  { title: "リストの納品・ご請求", body: "対象外を除いたリストをお渡しし、件数分だけご請求します。" },
];

const faq = [
  {
    q: "申込が少なかった場合、費用はどうなりますか？",
    a: "集まった有効リードの分だけのご請求です。最低件数はありません。",
  },
  {
    q: "リード数の保証はありますか？",
    a: "保証はしていません。開催前に目標件数を決めて集客します。",
  },
  {
    q: "予算の上限は決められますか？",
    a: "はい。開催前に、ご請求の上限件数を決められます。",
  },
  {
    q: "開催後の営業もお願いできますか？",
    a: "リストの納品までが対象です。その後の営業は御社でお願いします。",
  },
];

const closing = "毎月4社限定で受け付けています。まずは、開拓したい担当者をお聞かせください。";

/* ------------------------------------------------------------------ 部品 */

/** 相談ボタン。LPのボタンは動きを付けない */
function ConsultButton({ locale }: { locale: Locale }) {
  return (
    <a
      href={consultHref(locale)}
      className="inline-flex h-16 w-full items-center justify-center gap-4 bg-brand-500 px-10 text-lg font-bold tracking-[0.08em] text-white hover:bg-brand-600 sm:w-auto sm:min-w-[20rem]"
    >
      無料で相談する
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
        <path d="M6 3l5 5-5 5" />
      </svg>
    </a>
  );
}

/** セクション見出し。小さな英字ラベル + 日本語の見出し */
function Heading({ en, children }: { en: string; children: ReactNode }) {
  return (
    <Reveal variant="none">
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-brand-500">
        <span aria-hidden="true" className="h-px w-8 origin-left scale-x-0 bg-brand-500 transition-transform duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100" />
        {en}
      </p>
      <h2 className="mt-4 translate-y-5 text-[clamp(1.6rem,3.2vw,2.4rem)] font-black leading-snug tracking-[0.04em] text-ink opacity-0 transition-all delay-150 duration-700 ease-expo [word-break:auto-phrase] group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
        {children}
      </h2>
    </Reveal>
  );
}

/** 「5,000円〜」。ページの中で一番目立たせる数字 */
function Price({ className }: { className?: string }) {
  return (
    <span className={`whitespace-nowrap font-black tabular-nums tracking-tight text-brand-500 ${className ?? ""}`}>
      5,000<span className="text-[0.5em] tracking-normal">円〜</span>
    </span>
  );
}

/* ------------------------------------------------------------------ ページ */

export default function WebinarPage({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "ホーム", url: localePath("/", locale) },
            { name: "サービス一覧", url: localePath("/services", locale) },
            { name: "AI・セキュリティ商材向けリード獲得", url: localePath(PATH, locale) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "AI・セキュリティ商材向けリード獲得サービス",
            serviceType: "成果報酬型ウェビナーによるリード獲得支援",
            description: pageMeta.webinar.description,
            provider: { "@type": "Organization", name: site.name, url: site.url },
            areaServed: { "@type": "Country", name: "日本" },
            offers: {
              "@type": "Offer",
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                minPrice: 5000,
                priceCurrency: "JPY",
                valueAddedTaxIncluded: false,
                unitText: "1リード",
              },
            },
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />

      {/* 1. ファーストビュー */}
      <section className="relative isolate overflow-x-clip bg-white">
        <HeroBackground />
        <Container className="pb-20 pt-10 md:pb-28 md:pt-16">
          <nav aria-label="パンくずリスト" className="text-xs text-ink/50">
            <Link href={localePath("/", locale)} className="hover:text-ink">
              ホーム
            </Link>
            <span className="mx-2">/</span>
            <Link href={localePath("/services", locale)} className="hover:text-ink">
              サービス一覧
            </Link>
            <span className="mx-2">/</span>
            <span className="text-ink/80">AI・セキュリティ商材向けリード獲得</span>
          </nav>

          <div className="mt-12 md:mt-16">
            <div>
              <Reveal variant="fade">
                <p className="inline-block border border-brand-500 px-3 py-1.5 text-sm font-bold tracking-[0.12em] text-brand-500">
                  {fv.label}
                </p>
              </Reveal>
              <h1 className="mt-6 font-black leading-[1.45] tracking-[0.03em] text-ink">
                <Reveal as="span" variant="up" delay={50} className="mb-3 block text-[clamp(1.75rem,3.6vw,3rem)] text-brand-500">
                  「共催セミナー施策」で、
                </Reveal>
                <Reveal as="span" variant="up" delay={100} className="block text-[clamp(1.5rem,3vw,2.5rem)] [word-break:auto-phrase]">
                  AI/セキュリティに興味のある
                  <br className="hidden md:block" />
                  企業担当者を、
                </Reveal>
                <Reveal as="span" variant="none" delay={300} className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[clamp(1.5rem,3vw,2.5rem)]">
                  <span className="translate-y-6 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">1リード</span>
                  <span className="relative inline-block translate-y-10 opacity-0 transition-all delay-200 duration-1000 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
                    <Price className="text-[clamp(4rem,10vw,6.75rem)] leading-none" />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 h-[6px] w-full origin-left scale-x-0 bg-brand-500/20 transition-transform delay-[900ms] duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100"
                    />
                  </span>
                  <span className="translate-y-6 opacity-0 transition-all delay-500 duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">で開拓。</span>
                </Reveal>
              </h1>
              <Reveal variant="up" delay={500}>
                <p className="mt-8 max-w-2xl text-[17px] leading-[2] text-ink/80 md:text-lg">{fv.description}</p>
              </Reveal>

              <Reveal variant="none" delay={600} className="mt-8 max-w-2xl">
                <ul className="grid grid-cols-3 gap-2 sm:gap-3">
                  {fv.points.map((p, i) => (
                    <li
                      key={p}
                      style={{ transitionDelay: `${700 + i * 120}ms` }}
                      className="flex translate-y-4 items-center justify-center border border-ink/15 bg-white px-2 py-4 text-center text-base font-bold tracking-[0.04em] text-ink opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100 md:text-lg"
                    >
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <div className="mt-10">
                <ConsultButton locale={locale} />
              </div>
            </div>

          </div>
        </Container>
      </section>

      {/* 2. こんなお悩みはありませんか？ */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Problems">こんなお悩みはありませんか？</Heading>
          <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
            {problems.map((p, i) => (
              <li key={p}>
                <Reveal variant="up" delay={i * 110} className="flex h-full items-start gap-4 bg-white px-6 py-6 md:px-8 md:py-7">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border-2 border-brand-500">
                    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke={WINE} strokeWidth={3} aria-hidden="true">
                      <path
                        d="M4 10.5l4 4 8-9"
                        pathLength={1}
                        className="[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] delay-300 duration-700 ease-out group-data-[visible=true]/reveal:[stroke-dashoffset:0]"
                      />
                    </svg>
                  </span>
                  <span className="text-[17px] font-bold leading-[1.8] text-ink">{p}</span>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* サービス概要 */}
      <section id="overview" className="scroll-mt-24 bg-white py-20 md:py-28">
        <Container>
          <Heading en="Service">サービス概要</Heading>
          <p className="mt-8 max-w-3xl text-[17px] leading-[2] text-ink/80 md:text-lg">{overview.lead}</p>

          <div className="mt-12 grid items-stretch gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
            {/* 仕組みの図 */}
            <Reveal variant="fade" className="flex flex-col bg-[#F7F7F7] px-1 pb-5 pt-6 md:px-8 md:pb-6 md:pt-8">
              <p className="px-4 text-sm font-bold tracking-[0.12em] text-brand-500 md:px-0">共催セミナーの仕組み</p>
              <CoHostDiagram className="mx-auto mt-4 h-auto w-full max-w-[480px]" />
            </Reveal>

            {/* 役割分担 */}
            <div className="flex flex-col gap-5">
              <Reveal variant="up" className="border border-ink/15 bg-white px-6 py-7 md:px-8">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-brand-500 text-brand-500">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" />
                      <path d="M6 11a6 6 0 0 0 12 0M12 17v4M8 21h8" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold tracking-[0.12em] text-brand-500">{overview.client.label}</p>
                    <p className="text-xl font-black tracking-[0.04em] text-ink">{overview.client.title}</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {overview.client.items.map((it) => (
                    <li key={it} className="flex items-center gap-3 bg-[#F7F7F7] px-4 py-3 text-base font-bold text-ink">
                      <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-brand-500" />
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal variant="up" delay={150} className="flex-1 bg-brand-500 px-6 py-7 text-white md:px-8">
                <div className="flex items-center gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-brand-500">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path d="M4 6h16M4 12h16M4 18h10" />
                      <path d="M16 17l2 2 4-4" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-sm font-bold tracking-[0.12em] text-white/75">{overview.us.label}</p>
                    <p className="text-xl font-black tracking-[0.04em]">{overview.us.title}</p>
                  </div>
                </div>
                <ul className="mt-5 grid gap-3">
                  {overview.us.items.map((it, i) => (
                    <li key={it} className="flex items-center gap-4 bg-white/10 px-5 py-4 text-base font-bold md:text-[17px]">
                      <span className="text-sm font-black tabular-nums text-white/60">{String(i + 1).padStart(2, "0")}</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. 選ばれる3つの理由 */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Reasons">選ばれる3つの理由</Heading>
          <ol className="mt-10 grid gap-6 md:mt-14 md:grid-cols-3">
            {reasons.map((r, i) => {
              const Icon = reasonIcons[i];
              return (
                <li key={r.title}>
                  <Reveal variant="up" delay={i * 140} className="flex h-full flex-col border border-ink/10 bg-white px-6 pb-8 pt-7 md:px-8 h-full">
                    <div className="flex items-start justify-between">
                      <p className="text-5xl font-black tabular-nums leading-none text-brand-500/15">{String(i + 1).padStart(2, "0")}</p>
                      <Icon />
                    </div>
                    <h3 className="mt-6 text-xl font-black leading-[1.6] tracking-[0.03em] text-ink [word-break:auto-phrase]">{r.title}</h3>
                    <p className="mt-4 text-base leading-[2] text-ink/75">{r.body}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>

          <Reveal variant="up" className="mt-10 grid items-center gap-8 bg-white px-5 py-8 md:mt-14 md:px-10 md:py-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12">
            <div>
              <p className="text-sm font-bold tracking-[0.12em] text-brand-500">費用のイメージ</p>
              <p className="mt-3 text-xl font-black leading-[1.7] tracking-[0.03em] text-ink [word-break:auto-phrase]">
                お支払いは、有効なリードの分だけ
              </p>
              <p className="mt-4 text-base leading-[1.9] text-ink/70">
                初期費用、月額費用は0円です。ご請求の上限件数も、開催前に決められます。
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ink/50">※ 考え方を示したイメージ図です。</p>
            </div>
            <div className="border border-ink/10 bg-white p-4 md:p-6">
              <CostLegend />
              <CostChart className="mt-4 hidden h-auto w-full sm:block" />
              <CostChart compact className="mt-4 h-auto w-full sm:hidden" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 過去の開催例 */}
      <section id="cases" className="scroll-mt-24 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Cases">過去の開催例</Heading>
          <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
            {cases.map((c, i) => (
              <li key={c.image}>
                <Reveal variant="up" delay={i * 140} className="flex h-full flex-col bg-white">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EDEDED]">
                    <Image src={c.image} alt={`過去の開催例：${c.title}`} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col px-5 py-5 md:px-6">
                    <p className="text-sm font-bold tracking-[0.06em] text-brand-500">{c.partner}</p>
                    <p className="mt-2 text-base font-bold leading-[1.7] text-ink [word-break:auto-phrase]">{c.title}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 4. 料金 */}
      <section id="price" className="scroll-mt-24 bg-white py-20 md:py-28">
        <Container>
          <Heading en="Price">料金</Heading>
          <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2">
            <Reveal variant="none" className="flex flex-col border border-t-0 border-ink/10 bg-white">
              <span aria-hidden="true" className="block h-1 w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-1000 ease-expo group-data-[visible=true]/reveal:scale-x-100" />
              <div className="flex flex-1 flex-col px-6 py-8 md:px-10 md:py-10">
                <h3 className="text-xl font-black tracking-[0.06em] text-ink">オンライン開催</h3>
                <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                  <span className="inline-block translate-y-6 opacity-0 transition-all delay-200 duration-1000 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
                    <Price className="text-[clamp(3.5rem,7vw,5rem)] leading-none" />
                  </span>
                  <span className="text-base font-bold text-ink">／1リード（税別）</span>
                </p>
                <ul className="mt-8 space-y-3 border-t border-ink/10 pt-6">
                  {online.map((t) => (
                    <li key={t} className="flex gap-3 text-base leading-[1.9] text-ink/80">
                      <span aria-hidden="true" className="mt-[0.8em] h-1.5 w-1.5 shrink-0 bg-brand-500" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            <Reveal variant="none" delay={150} className="flex flex-col border border-t-0 border-ink/10 bg-white">
              <span aria-hidden="true" className="block h-1 w-full origin-left scale-x-0 bg-ink/30 transition-transform duration-1000 ease-expo group-data-[visible=true]/reveal:scale-x-100" />
              <div className="flex flex-1 flex-col px-6 py-8 md:px-10 md:py-10">
                <h3 className="text-xl font-black tracking-[0.06em] text-ink">オフライン開催</h3>
                <p className="mt-5 text-[clamp(2rem,4vw,2.75rem)] font-black leading-none tracking-[0.04em] text-ink">お見積もり</p>
                <ul className="mt-8 space-y-3 border-t border-ink/10 pt-6">
                  {offline.map((t) => (
                    <li key={t} className="flex gap-3 text-base leading-[1.9] text-ink/80">
                      <span aria-hidden="true" className="mt-[0.8em] h-1.5 w-1.5 shrink-0 bg-ink/40" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
          <div className="mt-12 flex justify-center">
            <ConsultButton locale={locale} />
          </div>
        </Container>
      </section>

      {/* 7. 開催までの流れ */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Flow">開催までの流れ</Heading>
          <Reveal variant="none" className="relative mt-12 md:mt-16">
            {/* つなぐ線(PCは横、スマホは縦) */}
            <span aria-hidden="true" className="absolute left-[27px] top-7 hidden h-[2px] w-[calc(80%+1.2rem)] origin-left scale-x-0 bg-brand-500/30 transition-transform duration-[1600ms] ease-out group-data-[visible=true]/reveal:scale-x-100 lg:block" />
            <span aria-hidden="true" className="absolute bottom-7 left-[27px] top-7 w-[2px] origin-top scale-y-0 bg-brand-500/30 transition-transform duration-[1600ms] ease-out group-data-[visible=true]/reveal:scale-y-100 lg:hidden" />
            <ol className="relative grid gap-8 lg:grid-cols-5 lg:gap-6">
              {flow.map((f, i) => (
                <li
                  key={f.title}
                  style={{ transitionDelay: `${i * 220}ms` }}
                  className="grid translate-y-4 grid-cols-[56px_1fr] gap-x-5 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100 lg:block"
                >
                  <span
                    className={`relative grid h-14 w-14 place-items-center rounded-full text-lg font-black tabular-nums ${
                      i === flow.length - 1 ? "bg-brand-500 text-white" : "border-2 border-brand-500 bg-white text-brand-500"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="lg:mt-6">
                    <h3 className="pt-3 text-lg font-black tracking-[0.04em] text-ink lg:pt-0 lg:text-xl">{f.title}</h3>
                    <p className="mt-3 text-base leading-[1.9] text-ink/75">{f.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* 8. よくある質問 */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <Heading en="FAQ">よくある質問</Heading>
          <div className="mt-10 space-y-3 md:mt-12">
            {faq.map((f, i) => (
              <Reveal key={f.q} variant="up" delay={i * 90}>
                <details className="group border border-ink/10 bg-white">
                  <summary className="flex cursor-pointer list-none items-start gap-4 px-6 py-6 md:px-8 [&::-webkit-details-marker]:hidden">
                    <span aria-hidden="true" className="text-lg font-black leading-[1.7] text-brand-500">Q.</span>
                    <span className="flex-1 text-[17px] font-bold leading-[1.7] text-ink">{f.q}</span>
                    <span aria-hidden="true" className="relative mt-2 h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180">
                      <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-ink/60" />
                      <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-ink/60 transition-transform duration-300 group-open:scale-y-0" />
                    </span>
                  </summary>
                  <div className="flex items-start gap-4 border-t border-ink/10 px-6 py-6 md:px-8">
                    <span aria-hidden="true" className="text-lg font-black leading-[1.8] text-ink/40">A.</span>
                    <p className="flex-1 text-base leading-[1.9] text-ink/80">{f.a}</p>
                  </div>
                </details>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. お問い合わせ */}
      <section id="contact" className="scroll-mt-24 bg-[#F7F7F7] py-20 md:py-28">
        <Container className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-500">Contact</p>
          <Reveal variant="up">
            <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(1.4rem,2.8vw,2rem)] font-black leading-[1.7] tracking-[0.04em] text-ink [word-break:auto-phrase]">
              {closing}
            </h2>
          </Reveal>
          <div className="mt-10 flex justify-center">
            <ConsultButton locale={locale} />
          </div>
        </Container>
      </section>
    </>
  );
}
