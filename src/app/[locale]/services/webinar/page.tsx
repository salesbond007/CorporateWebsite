import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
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

const leadDefinition =
  "法人の担当者が、会社のメールアドレスで、必要事項を正しく入力した申込を1リードと数えます。";
const excluded = ["フリーアドレス", "フリーランス・個人", "学生", "重複した申込", "虚偽の入力", "同業他社"];
const leadNote = "当日欠席された方も、1リードに含みます。";

const themes = [
  { tag: "AI", title: "社内のAI活用が進まない原因と対策" },
  { tag: "DX", title: "問い合わせ対応や事務作業を減らす進め方" },
  { tag: "セキュリティ", title: "生成AIからの情報漏えいを防ぐルール作り" },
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
    <div>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-brand-500">
        <span aria-hidden="true" className="h-px w-8 bg-brand-500" />
        {en}
      </p>
      <h2 className="mt-4 text-[clamp(1.6rem,3.2vw,2.4rem)] font-black leading-snug tracking-[0.04em] text-ink [word-break:auto-phrase]">
        {children}
      </h2>
    </div>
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
      <section className="bg-white">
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

          <p className="mt-12 inline-block border border-brand-500 px-3 py-1.5 text-sm font-bold tracking-[0.12em] text-brand-500 md:mt-16">
            {fv.label}
          </p>
          <h1 className="mt-6 font-black leading-[1.45] tracking-[0.03em] text-ink">
            <span className="block text-[clamp(1.5rem,3.4vw,2.6rem)] [word-break:auto-phrase]">
              AI・DX・セキュリティに興味のある
              <br className="hidden md:block" />
              企業担当者を、
            </span>
            <span className="mt-2 flex flex-wrap items-baseline gap-x-3 text-[clamp(1.5rem,3.4vw,2.6rem)]">
              <span>1リード</span>
              <Price className="text-[clamp(4rem,12vw,8.5rem)] leading-none" />
              <span>で開拓。</span>
            </span>
          </h1>
          <p className="mt-8 max-w-2xl text-[17px] leading-[2] text-ink/80 md:text-lg">{fv.description}</p>

          <ul className="mt-8 grid max-w-2xl grid-cols-3 gap-2 sm:gap-3">
            {fv.points.map((p) => (
              <li
                key={p}
                className="flex items-center justify-center border border-ink/15 bg-[#F7F7F7] px-2 py-4 text-center text-base font-bold tracking-[0.04em] text-ink md:text-lg"
              >
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <ConsultButton locale={locale} />
          </div>
        </Container>
      </section>

      {/* 2. こんなお悩みはありませんか？ */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Problems">こんなお悩みはありませんか？</Heading>
          <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
            {problems.map((p) => (
              <li key={p} className="flex items-start gap-4 bg-white px-6 py-6 md:px-8 md:py-7">
                <svg viewBox="0 0 20 20" className="mt-1 h-5 w-5 shrink-0 text-brand-500" fill="none" stroke="currentColor" strokeWidth={2.4} aria-hidden="true">
                  <path d="M4 10.5l4 4 8-9" />
                </svg>
                <span className="text-[17px] font-bold leading-[1.8] text-ink">{p}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 3. 選ばれる3つの理由 */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <Heading en="Reasons">選ばれる3つの理由</Heading>
          <ol className="mt-10 grid gap-10 md:mt-14 md:grid-cols-3 md:gap-8">
            {reasons.map((r, i) => (
              <li key={r.title} className="border-t-2 border-brand-500 pt-6">
                <p className="text-4xl font-black tabular-nums leading-none text-brand-500">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-5 text-xl font-black leading-[1.6] tracking-[0.03em] text-ink [word-break:auto-phrase]">{r.title}</h3>
                <p className="mt-4 text-base leading-[2] text-ink/75">{r.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 4. 料金 */}
      <section id="price" className="scroll-mt-24 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Price">料金</Heading>
          <div className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2">
            <div className="flex flex-col border-t-4 border-brand-500 bg-white px-6 py-8 md:px-10 md:py-10">
              <h3 className="text-xl font-black tracking-[0.06em] text-ink">オンライン開催</h3>
              <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                <Price className="text-[clamp(3.5rem,7vw,5rem)] leading-none" />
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
            <div className="flex flex-col border-t-4 border-ink/30 bg-white px-6 py-8 md:px-10 md:py-10">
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
          </div>
          <div className="mt-12 flex justify-center">
            <ConsultButton locale={locale} />
          </div>
        </Container>
      </section>

      {/* 5. 1リードの数え方 */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <Heading en="Lead">1リードの数え方</Heading>
          <p className="mt-10 max-w-3xl border-l-4 border-brand-500 pl-5 text-lg font-bold leading-[1.9] text-ink md:mt-12 md:pl-7 md:text-xl">
            {leadDefinition}
          </p>
          <div className="mt-12">
            <h3 className="text-lg font-black tracking-[0.06em] text-ink">請求の対象外</h3>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {excluded.map((x) => (
                <li
                  key={x}
                  className="flex items-center justify-center border border-ink/15 px-3 py-4 text-center text-base font-bold leading-snug text-ink/80"
                >
                  {x}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-base leading-[1.9] text-ink/70">※ {leadNote}</p>
          </div>
        </Container>
      </section>

      {/* 6. 開催テーマの例 */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Themes">開催テーマの例</Heading>
          <ul className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
            {themes.map((t) => (
              <li key={t.tag} className="flex flex-col gap-4 bg-white px-6 py-7 md:px-8 md:py-8">
                <span className="self-start bg-brand-500 px-3 py-1 text-sm font-bold tracking-[0.1em] text-white">{t.tag}</span>
                <span className="text-lg font-bold leading-[1.75] text-ink [word-break:auto-phrase]">{t.title}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 7. 開催までの流れ */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <Heading en="Flow">開催までの流れ</Heading>
          <ol className="mt-10 border-t border-ink/10 md:mt-12">
            {flow.map((f, i) => (
              <li
                key={f.title}
                className="grid grid-cols-[3rem_1fr] gap-x-4 gap-y-2 border-b border-ink/10 py-6 md:grid-cols-[4.5rem_16rem_1fr] md:items-center md:gap-x-8 md:py-8"
              >
                <span className="row-span-2 text-3xl font-black tabular-nums leading-none text-brand-500 md:row-span-1 md:text-4xl">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-black tracking-[0.04em] text-ink md:text-xl">{f.title}</h3>
                <p className="text-base leading-[1.9] text-ink/75">{f.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 8. よくある質問 */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="FAQ">よくある質問</Heading>
          <div className="mt-10 space-y-3 md:mt-12">
            {faq.map((f) => (
              <details key={f.q} className="group bg-white">
                <summary className="flex cursor-pointer list-none items-start gap-4 px-6 py-6 md:px-8 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="text-lg font-black leading-[1.7] text-brand-500">Q.</span>
                  <span className="flex-1 text-[17px] font-bold leading-[1.7] text-ink">{f.q}</span>
                  <span aria-hidden="true" className="relative mt-2 h-4 w-4 shrink-0">
                    <span className="absolute left-0 top-1/2 h-0.5 w-4 -translate-y-1/2 bg-ink/60" />
                    <span className="absolute left-1/2 top-0 h-4 w-0.5 -translate-x-1/2 bg-ink/60 group-open:hidden" />
                  </span>
                </summary>
                <div className="flex items-start gap-4 border-t border-ink/10 px-6 py-6 md:px-8">
                  <span aria-hidden="true" className="text-lg font-black leading-[1.8] text-ink/40">A.</span>
                  <p className="flex-1 text-base leading-[1.9] text-ink/80">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. お問い合わせ */}
      <section id="contact" className="scroll-mt-24 bg-white py-20 md:py-28">
        <Container className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-500">Contact</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(1.4rem,2.8vw,2rem)] font-black leading-[1.7] tracking-[0.04em] text-ink [word-break:auto-phrase]">
            {closing}
          </h2>
          <div className="mt-10 flex justify-center">
            <ConsultButton locale={locale} />
          </div>
        </Container>
      </section>
    </>
  );
}
