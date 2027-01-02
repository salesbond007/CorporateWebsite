import type { Metadata } from "next";
import "@fontsource/m-plus-1p/400.css";
import "@fontsource/m-plus-1p/500.css";
import "@fontsource/m-plus-1p/700.css";
import "@fontsource/m-plus-1p/800.css";
import type { CSSProperties, ReactNode } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HeroBackground } from "@/components/webinar/HeroBackground";
import { OverviewScene } from "@/components/webinar/OverviewScene";
import { ProblemIllust } from "@/components/webinar/ProblemIllust";
import { LogoMarquee } from "@/components/webinar/LogoMarquee";
import { ServiceLeadForm } from "@/components/contact/ServiceLeadForm";
import { ReasonIcon1, ReasonIcon2, ReasonIcon3 } from "@/components/webinar/Graphics";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMeta, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { localePath } from "@/i18n/path";
import { isLocale, type Locale } from "@/i18n/config";

const PATH = "/services/webinar";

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
    jaOnly: true,
  });
}

/**
 * LP用のゴシック体(見出しの力強さと読みやすさを両立)。サイト共通の書体変数をこのLPの中だけ差し替える。
 * フォントはサイト内から配信する(@fontsource)。
 */
const lpFontStyle = {
  "--font-noto-sans-jp": '"M PLUS 1p"',
  // かなの字間を詰め、見出しを引き締める
  fontFeatureSettings: '"palt"',
} as CSSProperties;

/* ------------------------------------------------------------------ 原稿 */

/** お悩み。[ ] で囲んだ部分を強調する */
const problems = [
  { text: "営業代行に[固定費]を払ったが、[成果が出なかった]" },
  { text: "広告の[クリック単価]が上がり、獲得単価が合わない" },
  { text: "ウェビナーを通して、[ブランディング]と[リード獲得]をしたい" },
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

/** 選ばれる理由。[ ] で囲んだ部分を目立たせる */
const reasons = [
  {
    title: "お支払いは、[有効なリードの分だけ]",
    body: "個人、フリーランス、学生、競合、重複、フリーアドレスの申込は請求しません。",
  },
  {
    title: "[1万名以上]のバイネームリストにアプローチ",
    body: "過去にAI関連の展示会やイベントに参加した、1万名以上のバイネームリストを中心にご案内。そのほかSNSなども幅広く活用して集客します。",
  },
  {
    title: "[低コスト]で始められる",
    body: "申込がなければ、費用は発生しません。単価は1リード5,000円〜。集客にかかるマーケティング費用もSecuriTown（運営）が負担します。",
  },
];

/** 料金(オンライン開催)。費用が0円のもの */
const priceZero = [
  { label: "初期費用", value: "0", unit: "円" },
  { label: "月額費用", value: "0", unit: "円" },
  { label: "集客費用", value: "0", unit: "円" },
];
/** 有効リードに数えないもの(請求の対象外) */
const excluded = ["個人", "フリーランス", "学生", "競合", "重複", "フリーアドレス"];
/** 料金に含まれるもの */
const priceIncludes = ["企画のすり合わせ", "集客（バイネームリスト・SNSなど）", "当日の配信", "有効なリードのリストの納品"];

const WINE = "#7A1E35";
const reasonIcons = [ReasonIcon1, ReasonIcon2, ReasonIcon3];

/** サービス概要 */
const overview = {
  lead: ["ウェビナーを通じて、", "有効リードを獲得。"],
  rows: [
    { label: "クライアント", text: "オンラインでご登壇" },
    { label: "SecuriTown（運営）", text: "集客・配信" },
    { label: "参加者", text: "AI・セキュリティに関心のある企業担当者" },
    { label: "クライアントへ納品", text: "有効なリードのリスト" },
  ],
};

/** 相性の良い企業 */
const fits = [
  { en: "AI Consulting", title: "AIコンサル・研修", items: ["AI導入支援", "生成AI研修", "AI人材の育成"] },
  { en: "Development", title: "AI・システムの受託開発", items: ["AI開発", "業務システム開発", "アプリ開発"] },
  { en: "SaaS / IT Tools", title: "SaaS・ITツール", items: ["業務効率化ツール", "AIツール", "クラウドサービス"] },
  { en: "Security", title: "セキュリティ", items: ["セキュリティ製品", "脆弱性診断", "認証取得の支援"] },
  { en: "DX / SIer", title: "DX支援・SIer", items: ["業務改善", "IT導入支援", "データ活用", "クラウド移行"] },
  { en: "IT Talent", title: "IT人材サービス", items: ["エンジニア派遣", "フリーランス紹介", "IT人材の採用支援"] },
];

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
  { title: "企画", body: "ベストなテーマと内容を、クライアントとSecuriTown（運営）で厳密にすり合わせて決めます。" },
  { title: "集客", body: "告知ページの作成からご案内まで、SecuriTown（運営）が担当します。" },
  { title: "開催", body: "配信はSecuriTown（運営）が担当します。クライアントにはご登壇いただきます。" },
  { title: "リストの納品・ご請求", body: "対象外を除いたリストをお渡しし、件数分だけご請求します。" },
];

const faq = [
  {
    q: "どのようなサービスですか？",
    a: "BOND EXPOは、セールスボンド株式会社が提供する、AI事業者・セキュリティ企業向けの成果報酬型リード獲得サービスです。ウェビナー（オンラインセミナー）の集客と配信をSecuriTown（運営）が担当し、集まった有効リードのリストを1リード5,000円〜（税別）で納品します。",
  },
  {
    q: "有効リードの条件は何ですか？",
    a: "お申込のうち、個人、フリーランス、学生、競合にあたる企業、重複、フリーアドレスを除いたものを有効リードとします。除いた分は請求しません。",
  },
  {
    q: "申込が少なかった場合、費用はどうなりますか？",
    a: "集まった有効リードの分だけのご請求です。最低件数はありません。",
  },
  {
    q: "費用はいくらかかりますか？",
    a: "1リード5,000円〜（税別）です。初期費用、月額費用、集客費用はかかりません。単価は開催内容や対象の条件により異なり、開催前に確定します。",
  },
  {
    q: "ウェビナーとセミナーは違うものですか？",
    a: "ウェビナーは、オンラインで開催するセミナーのことです。本サービスのセミナーは、オンラインで開催します。",
  },
  {
    q: "AI事業者以外でも利用できますか？",
    a: "はい。セキュリティ企業のほか、SaaS・ITツール、システムの受託開発、DX支援・SIer、IT人材サービスの企業とも相性の良いサービスです。",
  },
  {
    q: "相談から開催まで、どのくらいかかりますか？",
    a: "準備から開催までの平均期間は1〜2ヶ月です。",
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
    a: "リストの納品までが対象です。その後の営業は、クライアントにてお願いします。",
  },
];

/** サービス概要の表。検索やAIの回答で引用されやすいよう、要点を1か所にまとめる */
const summary = [
  { label: "サービス名", text: "BOND EXPO（成果報酬型リード獲得ウェビナー）" },
  { label: "提供会社", text: "セールスボンド株式会社（SecuriTownを運営）" },
  { label: "対象", text: "AI事業者、セキュリティ企業、SaaS・ITツール、受託開発、DX支援・SIer、IT人材サービスなど" },
  { label: "内容", text: "ウェビナー（オンラインセミナー）の企画のすり合わせ、集客、当日の配信、有効リードのリストの納品" },
  { label: "料金", text: "1リード5,000円〜（税別）。初期費用・月額費用・集客費用は0円" },
  { label: "請求の対象外", text: excluded.join("、") },
  { label: "準備期間", text: "準備から開催まで平均1〜2ヶ月" },
];

const closing = "まずは、開拓したい担当者をお聞かせください。";

/* ------------------------------------------------------------------ 部品 */

/** 資料請求ボタン。ページ下部の入力フォームへ移動する。LPのボタンは動きを付けない */
function ConsultButton() {
  return (
    <a
      href="#contact"
      className="inline-flex h-20 w-full items-center justify-center gap-5 bg-brand-500 px-12 text-xl font-black tracking-[0.1em] text-white hover:bg-brand-600 sm:w-auto sm:min-w-[26rem] md:h-24 md:min-w-[30rem] md:text-2xl"
    >
      資料請求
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
    <div style={lpFontStyle} className="font-sans">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "ホーム", url: localePath("/", locale) },
            { name: "サービス一覧", url: localePath("/services", locale) },
            { name: "BOND EXPO（成果報酬型リード獲得ウェビナー）", url: localePath(PATH, locale) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "BOND EXPO（成果報酬型リード獲得ウェビナー）",
            alternateName: ["AI事業者向けリード獲得ウェビナー", "成果報酬型セミナー集客"],
            serviceType: "ウェビナー（オンラインセミナー）による成果報酬型リード獲得支援",
            url: `${site.url.replace(/\/$/, "")}/ja${PATH}`,
            audience: { "@type": "BusinessAudience", audienceType: "AI事業者・セキュリティ企業・SaaS企業" },
            brand: { "@type": "Brand", name: "SecuriTown" },
            description: pageMeta.webinar.description,
            provider: {
              "@type": "Organization",
              "@id": `${site.url.replace(/\/$/, "")}/#organization`,
              name: site.legalName,
              url: site.url,
            },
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
        <Container className="pb-32 pt-14 md:pb-44 md:pt-24">

          <div>
            <div>
              <h1 className="font-black leading-[1.45] tracking-[0.03em] text-ink">
                <Reveal as="span" variant="up" className="mb-5 block text-[clamp(1.05rem,1.8vw,1.4rem)] text-brand-500 [word-break:auto-phrase]">
                  AI事業者・セキュリティ企業向け リード獲得
                </Reveal>
                <Reveal as="span" variant="up" delay={50} className="mb-4 block text-[clamp(1.75rem,3.4vw,2.75rem)]">
                  <span className="bg-brand-500 px-3 py-1 text-white [box-decoration-break:clone]">ウェビナー施策</span>
                  <span className="ml-1">で、</span>
                </Reveal>
                <Reveal as="span" variant="up" delay={100} className="block text-[clamp(1.5rem,3vw,2.5rem)] [word-break:auto-phrase]">
                  AI/セキュリティに興味のある
                  <br className="hidden md:block" />
                  企業担当者を、
                </Reveal>
                <Reveal as="span" variant="none" delay={300} className="mt-2 flex flex-col items-start gap-y-1 text-[clamp(1.5rem,3vw,2.5rem)] sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-3">
                  <span className="translate-y-6 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">1リード</span>
                  <span className="relative inline-block translate-y-10 opacity-0 transition-all delay-200 duration-1000 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
                    <Price className="text-[clamp(4rem,9vw,6.5rem)] leading-none" />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-0 h-[6px] w-full origin-left scale-x-0 bg-brand-500/20 transition-transform delay-[900ms] duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100"
                    />
                  </span>
                  <span className="translate-y-6 opacity-0 transition-all delay-500 duration-700 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">で開拓。</span>
                </Reveal>
              </h1>
              <Reveal variant="up" delay={500}>
                <ul className="mt-8 grid grid-cols-2 gap-2 whitespace-nowrap font-black leading-none text-brand-500 sm:flex sm:flex-wrap sm:gap-3">
                  <li className="flex items-baseline justify-center gap-0.5 border-[3px] border-brand-500 bg-white px-1 py-3 sm:gap-1.5 sm:px-5 lg:px-7 lg:py-4">
                    <span className="text-sm sm:text-base lg:text-2xl">初期費用</span>
                    <span className="text-[2rem] lg:text-[3.25rem]">0</span>
                    <span className="text-sm sm:text-base lg:text-2xl">円</span>
                  </li>
                  <li className="flex items-center justify-center border-[3px] border-brand-500 bg-white px-1 py-3 text-[1.15rem] tracking-[0.02em] sm:px-5 sm:text-[1.4rem] lg:px-7 lg:py-4 lg:text-[2.25rem]">
                    完全成果報酬
                  </li>
                </ul>
              </Reveal>

              <div className="mt-10">
                <ConsultButton />
              </div>
            </div>

          </div>
        </Container>
        {/* 下端の斜めの帯 */}
        <svg aria-hidden="true" viewBox="0 0 1440 140" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full md:h-28">
          <polygon points="0,140 0,128 1440,10 1440,34 0,140" fill="#7A1E35" className="wb-band" />
          <polygon points="0,140 1440,44 1440,140" fill="#FFFFFF" />
        </svg>
      </section>

      {/* 共催企業のロゴ */}
      <section aria-label="共催企業" className="bg-white pb-14 pt-4 md:pb-20 md:pt-6">
        <Container>
          <Reveal variant="up">
            <p className="text-center text-xl font-black leading-[1.6] tracking-[0.04em] text-ink [word-break:auto-phrase] md:text-[1.75rem]">
              <span className="text-brand-500">スタートアップ〜大手</span>まで、ウェビナー実績あり
            </p>
          </Reveal>
        </Container>
        <div className="mt-6 md:mt-8">
          <LogoMarquee />
        </div>
      </section>

      {/* 2. こんなお悩みはありませんか？ */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Problems">こんなお悩みはありませんか？</Heading>
          <ul className="mx-auto mt-16 grid max-w-[1080px] gap-y-14 md:mt-20 md:grid-cols-3 md:gap-x-4 lg:gap-6">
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
                    kind={(i + 1) as 1 | 2 | 3}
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
          <Heading en="Service">
            {overview.lead[0]}
            <br />
            {overview.lead[1]}
          </Heading>
          <Reveal variant="up" delay={100}>
            <p className="mx-auto mt-7 max-w-[46rem] text-base font-medium leading-[2] text-ink/80 md:text-center md:text-[17px]">
              セールスボンド株式会社が提供する、AI事業者・セキュリティ企業のためのリード獲得サービスです。ウェビナー（オンラインセミナー）の集客から配信、有効リードのリストの納品までを、成果報酬で行います。
            </p>
          </Reveal>
          <Reveal variant="fade" delay={200} className="mt-8 overflow-hidden md:mt-14">
            <OverviewScene className="mx-auto h-auto w-full max-w-[1000px]" />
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
          <ol className="mt-20 grid gap-x-8 gap-y-20 md:mt-24 lg:grid-cols-3">
            {reasons.map((r, i) => {
              const Icon = reasonIcons[i];
              return (
                <li key={r.title} className="relative">
                  <Reveal variant="up" delay={i * 140} className="relative flex h-full flex-col border-t-[6px] border-brand-500 bg-white px-8 pb-10 pt-14 md:px-10">
                    {/* 大きな白抜き数字。カードの上辺にかかる */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-[3.75rem] left-6 text-[6.5rem] font-black leading-none tracking-[-0.04em] text-white [-webkit-text-stroke:4px_#7A1E35] [paint-order:stroke_fill] md:left-8"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="absolute right-8 top-0 flex h-20 w-20 -translate-y-1/2 items-center justify-center rounded-full bg-brand-500 md:right-10">
                      <span className="flex h-[4.25rem] w-[4.25rem] items-center justify-center rounded-full bg-white">
                        <Icon className="h-9 w-9" />
                      </span>
                    </span>
                    <h3 className="mt-6 text-lg font-bold leading-[1.8] tracking-[0.02em] text-ink [word-break:auto-phrase] md:text-xl">
                      {r.title.split(/(\[[^\]]+\])/).map((part, k) =>
                        part.startsWith("[") ? (
                          <strong key={k} className="mt-1 block text-[clamp(1.9rem,2.8vw,2.35rem)] font-black leading-[1.45] text-brand-500">
                            <span className="box-decoration-clone shadow-[inset_0_-0.32em_0_#FBEAEE]">{part.slice(1, -1)}</span>
                          </strong>
                        ) : (
                          <span key={k} className="block">{part}</span>
                        ),
                      )}
                    </h3>
                    <p className="mt-6 border-t border-dashed border-ink/15 pt-6 text-base leading-[1.95] text-ink/75">{r.body}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* こんな企業様と相性が良いサービスです */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <Heading en="Good Fit">こんな企業様と相性が良いサービスです</Heading>
          {/* 罫線で区切った一覧。番号・英字・分野名・サービス例を文字だけで見せる */}
          <ul className="mt-12 grid gap-px border-y border-t-2 border-b-ink/15 border-t-ink bg-ink/15 sm:grid-cols-2 md:mt-16 lg:grid-cols-3">
            {fits.map((f, i) => (
              <li key={f.title} className="min-w-0 bg-white">
                <Reveal variant="fade" delay={(i % 3) * 120} className="flex h-full flex-col px-1 py-8 sm:px-8 md:py-10">
                  <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-ink/45">
                    <span className="text-sm tabular-nums text-brand-500">{String(i + 1).padStart(2, "0")}</span>
                    <span aria-hidden="true" className="h-px w-6 origin-left scale-x-0 bg-brand-500 transition-transform delay-200 duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100" />
                    {f.en}
                  </p>
                  <h3 className="mt-4 text-[1.4rem] font-black leading-snug tracking-[0.02em] text-ink [word-break:auto-phrase] md:text-2xl">
                    {f.title}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-x-2 text-base leading-[1.9] text-ink/70">
                    {f.items.map((t, k) => (
                      <li key={t} className="whitespace-nowrap">
                        {t}
                        {k < f.items.length - 1 ? <span aria-hidden="true" className="ml-2 text-ink/25">/</span> : null}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 過去の開催例 */}
      <section id="cases" className="scroll-mt-24 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Cases">過去の開催例</Heading>
          <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-3">
            {cases.map((c, i) => (
              <li key={c.image}>
                <Reveal variant="up" delay={i * 140} className="flex h-full flex-col border border-ink/10 bg-white">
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
          <Reveal variant="up" className="mx-auto mt-12 max-w-[1000px] border-2 border-brand-500 bg-white md:mt-16">
            {/* 見出しの帯 */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-brand-500 px-6 py-4 text-white md:px-10">
              <p className="flex items-baseline gap-3">
                <span className="text-xs font-bold tracking-[0.3em] text-white/70">ONLINE</span>
                <span className="text-xl font-black tracking-[0.06em] md:text-2xl">オンライン開催</span>
              </p>
              <p className="bg-white px-3 py-1 text-sm font-black tracking-[0.08em] text-brand-500 md:text-base">完全成果報酬</p>
            </div>

            <div className="grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              {/* 単価 */}
              <div className="px-6 py-9 md:px-10 md:py-12">
                <p className="text-base font-bold text-ink">1リードあたり</p>
                <p className="mt-2 flex flex-wrap items-baseline gap-x-3">
                  <span className="inline-block translate-y-6 opacity-0 transition-all delay-200 duration-1000 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
                    <Price className="text-[clamp(4.25rem,9vw,6.75rem)] leading-none" />
                  </span>
                  <span className="text-base font-bold text-ink/70">（税別）</span>
                </p>
                <ul className="mt-9 grid grid-cols-3 gap-3 md:gap-5">
                  {priceZero.map((z, i) => (
                    <li key={z.label} className="relative pt-4">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100"
                        style={{ transitionDelay: `${500 + i * 150}ms` }}
                      />
                      <span className="block text-xs font-bold leading-snug text-ink/60 md:text-sm">{z.label}</span>
                      <span className="mt-1 block whitespace-nowrap font-black leading-none text-ink">
                        {z.unit ? (
                          <>
                            <span className="text-[2rem] tabular-nums md:text-[2.5rem]">{z.value}</span>
                            <span className="ml-0.5 text-base">{z.unit}</span>
                          </>
                        ) : (
                          <span className="text-lg leading-[2.2rem] md:text-xl md:leading-[2.5rem]">{z.value}</span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 料金に含まれるもの */}
              <div className="border-t border-ink/10 bg-[#F7F7F7] px-6 py-9 md:border-l md:border-t-0 md:px-10 md:py-12">
                <h3 className="text-lg font-black tracking-[0.04em] text-ink">料金に含まれるもの</h3>
                <ul className="mt-5 space-y-3">
                  {priceIncludes.map((t) => (
                    <li key={t} className="flex items-center gap-3 border-b border-ink/10 pb-3 text-base font-bold text-ink">
                      <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center bg-brand-500 text-white">
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.6}>
                          <path d="M3 8.5l3.2 3L13 4.5" />
                        </svg>
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
                <h3 className="mt-8 text-lg font-black tracking-[0.04em] text-ink">請求の対象外</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {excluded.map((t) => (
                    <li key={t} className="border border-ink/20 bg-white px-3 py-1.5 text-[15px] font-bold text-ink">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="mt-6 text-sm leading-[1.8] text-ink/60">※単価は開催内容や対象の条件により異なり、開催前に確定します。</p>
              </div>
            </div>
          </Reveal>
          <div className="mt-12 flex justify-center">
            <ConsultButton />
          </div>
        </Container>
      </section>

      {/* 7. 開催までの流れ */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Flow">開催までの流れ</Heading>
          <Reveal variant="up" className="mt-8 flex justify-center md:mt-10">
            <p className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-1 border-2 border-brand-500 bg-white px-6 py-3 md:px-8">
              <span className="text-base font-bold text-ink">準備〜開催までの平均期間</span>
              <span className="whitespace-nowrap font-black leading-none text-brand-500">
                <span className="text-[2rem] tabular-nums md:text-[2.25rem]">1〜2</span>
                <span className="ml-0.5 text-lg">ヶ月</span>
              </span>
            </p>
          </Reveal>
          <Reveal variant="none" className="relative mt-10 md:mt-14">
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

      {/* サービス概要の表 */}
      <section id="summary" className="scroll-mt-24 bg-white pt-20 md:pt-28">
        <Container>
          <Heading en="Outline">サービス概要</Heading>
          <Reveal variant="up" className="mx-auto mt-10 max-w-[1000px] md:mt-12">
            <dl className="border-t-2 border-brand-500">
              {summary.map((r) => (
                <div key={r.label} className="grid gap-1 border-b border-ink/15 py-5 md:grid-cols-[13rem_1fr] md:gap-6 md:py-6">
                  <dt className="text-base font-black text-brand-500">{r.label}</dt>
                  <dd className="text-base font-medium leading-[1.85] text-ink">{r.text}</dd>
                </div>
              ))}
            </dl>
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

      {/* 9. お問い合わせ(背景はファーストビューと同じ写真) */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32">
        <HeroBackground haze="strong" />
        <Container className="text-center">
          <Reveal variant="up">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-500">Contact</p>
            <h2 className="mx-auto mt-7 max-w-3xl text-[clamp(1.5rem,3vw,2.25rem)] font-black leading-[1.7] tracking-[0.04em] text-ink [word-break:auto-phrase]">
              {closing}
            </h2>
          </Reveal>
          <Reveal variant="up" delay={150} className="mx-auto mt-12 max-w-3xl bg-white px-5 py-8 text-left shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] sm:px-8 md:mt-14 md:px-12 md:py-12">
            <p className="text-center text-xl font-black tracking-[0.04em] text-ink md:text-2xl">資料請求フォーム</p>
            <p className="mt-3 text-center text-base leading-[1.8] text-ink/70">ご入力いただいた内容を確認し、担当者より資料をお送りします。</p>
            <div className="mt-8">
              <ServiceLeadForm
                service="webinar"
                accent="wine"
                square
                topics={[]}
                fixedService="BOND EXPO（成果報酬型リード獲得ウェビナー）"
                submitLabel="資料を請求する"
                privacyHref={localePath("/privacy", locale)}
              />
            </div>
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
