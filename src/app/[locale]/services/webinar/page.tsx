import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HeroBackground } from "@/components/webinar/HeroBackground";
import { DocRequestForm } from "@/components/webinar/DocRequestForm";
import { OverviewScene } from "@/components/webinar/OverviewScene";
import { ProblemIllust } from "@/components/webinar/ProblemIllust";
import { ReasonIcon1, ReasonIcon2, ReasonIcon3 } from "@/components/webinar/Graphics";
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

/** お悩み。[ ] で囲んだ部分を強調する */
const problems = [
  { text: "営業代行に[固定費]を払ったが、[成果が出なかった]" },
  { text: "広告の[クリック単価]が上がり、獲得単価が合わない" },
  { text: "自社でセミナーを開いても、[人が集まらない]" },
  { text: "リードは取れても、[個人や対象外]の人が多い" },
];

function Emphasis({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\[[^\]]+\])/).map((part, i) =>
        part.startsWith("[") ? (
          <span key={i} className="text-brand-500">
            {part.slice(1, -1)}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}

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
  lead: ["御社は、ご登壇いただくだけ。", "企画から集客、運営、リストの納品まで弊社が担います。"],
  rows: [
    { label: "御社", text: "オンラインでご登壇" },
    { label: "セールスボンド", text: "企画・集客・配信と当日の司会" },
    { label: "参加者", text: "AI・セキュリティに関心のある企業担当者" },
    { label: "御社へ納品", text: "有効なリードのリスト" },
  ],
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
      className="inline-flex h-20 w-full items-center justify-center gap-5 bg-brand-500 px-12 text-xl font-black tracking-[0.1em] text-white hover:bg-brand-600 sm:w-auto sm:min-w-[26rem] md:h-24 md:min-w-[30rem] md:text-2xl"
    >
      無料で相談する
      <span aria-hidden="true" className="grid h-8 w-8 place-items-center rounded-full bg-white text-brand-500 md:h-9 md:w-9">
        <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2.6}>
          <path d="M6 3l5 5-5 5" />
        </svg>
      </span>
    </a>
  );
}

/** セクション見出し。小さな英字ラベル + 日本語の見出し */
function Heading({ en, children }: { en: string; children: ReactNode }) {
  return (
    <Reveal variant="none">
      <p className="flex items-center justify-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-brand-500">
        <span aria-hidden="true" className="h-px w-8 origin-right scale-x-0 bg-brand-500 transition-transform duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100" />
        {en}
        <span aria-hidden="true" className="h-px w-8 origin-left scale-x-0 bg-brand-500 transition-transform duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100" />
      </p>
      <h2 className="mt-4 translate-y-5 text-center text-[clamp(1.75rem,3.6vw,2.75rem)] font-black leading-snug tracking-[0.04em] text-ink opacity-0 transition-all delay-150 duration-700 ease-expo [word-break:auto-phrase] group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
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
        <Container className="pb-32 pt-10 md:pb-44 md:pt-16">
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

          <div className="mt-10 grid items-start gap-12 md:mt-14 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-10">
            <div>
              <Reveal variant="fade">
                <p className="inline-block border border-brand-500 px-3 py-1.5 text-sm font-bold tracking-[0.12em] text-brand-500">
                  {fv.label}
                </p>
              </Reveal>
              <h1 className="mt-6 font-black leading-[1.45] tracking-[0.03em] text-ink">
                <Reveal as="span" variant="up" delay={50} className="mb-4 block text-[clamp(1.75rem,3.4vw,2.75rem)]">
                  <span className="bg-brand-500 px-3 py-1 text-white [box-decoration-break:clone]">ウェビナー施策</span>
                  <span className="ml-1">で、</span>
                </Reveal>
                <Reveal as="span" variant="up" delay={100} className="block text-[clamp(1.5rem,3vw,2.5rem)] [word-break:auto-phrase]">
                  AI/セキュリティに興味のある
                  <br className="hidden md:block" />
                  企業担当者を、
                </Reveal>
                <Reveal as="span" variant="none" delay={300} className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[clamp(1.5rem,3vw,2.5rem)]">
                  <span className="translate-y-6 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">1リード</span>
                  <span className="relative inline-block translate-y-10 opacity-0 transition-all delay-200 duration-1000 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
                    <Price className="text-[clamp(4rem,6.6vw,5rem)] leading-none" />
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

            {/* 資料請求フォーム */}
            <div id="document" className="scroll-mt-24">
            <Reveal variant="up" delay={300} className="border-t-[6px] border-brand-500 bg-white px-6 pb-8 pt-7 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] md:px-8">
              <p className="text-center text-sm font-bold tracking-[0.12em] text-brand-500">無料でお送りします</p>
              <h2 className="mt-1 text-center text-2xl font-black tracking-[0.04em] text-ink">サービス資料のご請求</h2>
              <p className="mt-2 text-center text-base text-ink/70">料金や開催の流れをまとめた資料です。</p>
              <div className="mt-6">
                <DocRequestForm privacyHref={localePath("/privacy", locale)} />
              </div>
            </Reveal>
            </div>
          </div>
        </Container>
        {/* 下端の斜めの帯 */}
        <svg aria-hidden="true" viewBox="0 0 1440 140" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full md:h-28">
          <polygon points="0,140 0,128 1440,10 1440,34 0,140" fill="#7A1E35" className="wb-band" />
          <polygon points="0,140 1440,44 1440,140" fill="#F7F7F7" />
        </svg>
      </section>

      {/* 2. こんなお悩みはありませんか？ */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Problems">こんなお悩みはありませんか？</Heading>
          <ul className="mt-16 grid grid-cols-2 gap-x-3 gap-y-14 md:mt-20 lg:grid-cols-4 lg:gap-5">
            {problems.map((p, i) => (
              <li key={p.text} className="h-full">
                <Reveal variant="up" delay={i * 120} className="relative flex h-full flex-col items-center border border-ink/10 bg-white px-3 pb-12 pt-14 text-center md:px-6 md:pt-16">
                  {/* 番号の吹き出し */}
                  <span className="absolute left-1/2 top-0 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-500 text-white md:h-24 md:w-24">
                    <span className="flex flex-col items-center leading-none">
                      <span className="text-[11px] font-bold tracking-[0.15em] md:text-sm">お悩み</span>
                      <span className="mt-1 text-[1.75rem] font-black tabular-nums md:text-[2.5rem]">{i + 1}</span>
                    </span>
                    <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-brand-500" />
                  </span>
                  <ProblemIllust
                    kind={(i + 1) as 1 | 2 | 3 | 4}
                    className="h-32 w-auto scale-90 transition-transform duration-700 ease-expo group-data-[visible=true]/reveal:scale-100 md:h-44 lg:h-48"
                  />
                  <p className="mt-5 text-base font-black leading-[1.7] tracking-[0.02em] text-ink [word-break:auto-phrase] md:mt-6 md:text-lg">
                    <Emphasis text={p.text} />
                  </p>
                  {/* 下向きのシェブロン */}
                  <svg viewBox="0 0 40 28" aria-hidden="true" className="absolute -bottom-4 left-1/2 h-7 w-10 -translate-x-1/2" fill="none" stroke="#C9C9C9" strokeWidth={5}>
                    <path d="M4 4l16 10 16-10" />
                    <path d="M4 14l16 10 16-10" stroke={WINE} />
                  </svg>
                </Reveal>
              </li>
            ))}
          </ul>
          <Reveal variant="up">
            <p className="mt-16 text-center text-[clamp(1.2rem,2.4vw,1.6rem)] font-black leading-[1.8] tracking-[0.04em] text-ink [word-break:auto-phrase]">
              そのお悩み、<span className="text-brand-500">ウェビナー</span>で解決しませんか。
            </p>
          </Reveal>
        </Container>
      </section>

      {/* サービス概要 */}
      <section id="overview" className="scroll-mt-24 bg-white py-20 md:py-28">
        <Container>
          <Heading en="Service">サービス概要</Heading>
          <Reveal variant="up" delay={100}>
            <p className="mx-auto mt-8 max-w-4xl text-center text-[clamp(1.25rem,2.6vw,2rem)] font-black leading-[1.6] tracking-[0.03em] text-ink [word-break:auto-phrase]">
              {overview.lead[0]}
              <br />
              {overview.lead[1]}
            </p>
          </Reveal>
          <Reveal variant="fade" delay={200} className="mt-8 overflow-hidden md:mt-14">
            <OverviewScene className="-ml-[14%] h-auto w-[128%] max-w-none md:mx-auto md:w-full md:max-w-[1000px]" />
          </Reveal>
          {/* スマホでは吹き出しの代わりに番号つきの一覧 */}
          <ol className="mt-8 grid gap-3 md:hidden">
            {overview.rows.map((r, i) => (
              <li key={r.label} className="flex items-start gap-4 border border-ink/10 bg-white px-4 py-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-500 text-base font-black text-white">{i + 1}</span>
                <span>
                  <span className="block text-sm font-bold text-brand-500">{r.label}</span>
                  <span className="block text-base font-bold leading-[1.7] text-ink">{r.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 3. 選ばれる3つの理由 */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Reasons">選ばれる3つの理由</Heading>
          <ol className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 lg:gap-8">
            {reasons.map((r, i) => {
              const Icon = reasonIcons[i];
              return (
                <li key={r.title}>
                  <Reveal variant="up" delay={i * 140} className="flex h-full flex-col items-center border-t-[6px] border-brand-500 bg-white px-7 pb-14 pt-12 text-center md:min-h-[34rem] md:px-8">
                    <p className="text-sm font-bold tracking-[0.24em] text-brand-500">REASON</p>
                    <p className="mt-1 text-6xl font-black tabular-nums leading-none text-brand-500">{String(i + 1).padStart(2, "0")}</p>
                    <span className="mt-9 grid h-36 w-36 place-items-center rounded-full bg-[#F7F7F7]">
                      <Icon className="h-20 w-20" />
                    </span>
                    <h3 className="mt-9 text-[1.4rem] font-black leading-[1.6] tracking-[0.03em] text-ink [word-break:auto-phrase]">{r.title}</h3>
                    <span aria-hidden="true" className="mt-6 h-[3px] w-10 bg-brand-500" />
                    <p className="mt-6 text-[17px] leading-[2] text-ink/75">{r.body}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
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
        <Container>
          <Reveal variant="up" className="grid overflow-hidden bg-white shadow-[0_24px_60px_-36px_rgba(0,0,0,0.35)] lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]">
            <div className="flex flex-col items-center justify-center bg-brand-500 px-6 py-12 text-center text-white md:py-16">
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/70">Contact</p>
              <p className="mt-5 text-lg font-bold tracking-[0.1em]">毎月</p>
              <p className="text-[clamp(3rem,6vw,4.5rem)] font-black leading-none tracking-[0.02em]">
                4<span className="text-[0.5em]">社限定</span>
              </p>
              <p className="mt-4 border border-white/60 px-4 py-1.5 text-base font-bold tracking-[0.12em]">無料相談を受付中</p>
            </div>
            <div className="px-6 py-12 md:px-12 md:py-16">
              <h2 className="text-[clamp(1.35rem,2.4vw,1.9rem)] font-black leading-[1.7] tracking-[0.04em] text-ink [word-break:auto-phrase]">
                {closing}
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {fv.points.slice(0, 2).map((p) => (
                  <li key={p} className="bg-[#F7F7F7] px-4 py-2 text-base font-bold text-ink">
                    {p}
                  </li>
                ))}
                <li className="bg-[#F7F7F7] px-4 py-2 text-base font-bold text-ink">1リード5,000円〜</li>
              </ul>
              <div className="mt-8 flex flex-col gap-3">
                <ConsultButton locale={locale} />
                <a
                  href="#document"
                  className="inline-flex h-16 w-full items-center justify-center gap-3 border-2 border-brand-500 bg-white px-8 text-lg font-black tracking-[0.08em] text-brand-500 hover:bg-brand-500/5"
                >
                  資料を請求する
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
