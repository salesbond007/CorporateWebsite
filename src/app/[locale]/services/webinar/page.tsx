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
import { WebinarHeader } from "@/components/webinar/WebinarHeader";
import { OverviewScene } from "@/components/webinar/OverviewScene";
import { LeadButtons } from "@/components/webinar/LeadButtons";
import { ProblemIllust, type ProblemKind } from "@/components/webinar/ProblemIllust";
import { LogoMarquee } from "@/components/webinar/LogoMarquee";
import { ServiceLeadForm } from "@/components/contact/ServiceLeadForm";
import { CompareFigure, PayFigure, StageFigure } from "@/components/webinar/ReasonFigures";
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

/** ページで使うサービス名 */
const NAME = "BONDオンラインカンファレンス";

/** LP専用ナビゲーション(ページ内リンク) */
const navItems = [
  { label: "過去の開催例", href: "#cases" },
  { label: "サービスとは", href: "#overview" },
  { label: "選ばれる理由", href: "#reasons" },
  { label: "ご利用の流れ", href: "#flow" },
  { label: "よくある質問", href: "#faq" },
];

/** お悩み。[ ] で囲んだ部分を強調する */
const problems: { kind: ProblemKind; text: string }[] = [
  { kind: "compare", text: "展示会に出ても、[競合と並べて比べられて]しまう" },
  { kind: "cost", text: "Web広告の[1件単価]が上がり続けている" },
  { kind: "awareness", text: "良いサービスなのに、[知名度で負けて]しまう" },
  { kind: "busy", text: "セミナーを開きたいが、[企画や集客に手が回らない]" },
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

/** 選ばれる理由。図とセットで見せる。[ ] で囲んだ部分を強調する */
const reasons = [
  { Figure: CompareFigure, title: "競合と[比較検討されない]仕組み", body: "1ジャンル1商材まで。同じ回に、競合するサービスは並びません。" },
  { Figure: StageFigure, title: "[ブランディング]に直結する仕組み", body: "業界の第一人者や大手企業と同じ舞台に登壇し、御社の信頼を高めます。" },
  { Figure: PayFigure, title: "有効リードベースの[完全成果報酬型]", body: "固定費は0円。お支払いは、有効リードの分だけです。人が集まらなければ、費用は0円です。" },
];

const WINE = "#7A1E35";

/** BONDオンラインカンファレンスとは */
const overview = {
  lead: [
    "業界の第一人者や大手企業と共催する、オンラインカンファレンスです。",
    "見込み客の獲得と長期的なブランディングを実現するオンラインのカンファレンスです。",
  ],
  /** 図の番号に対応する説明(スマホ用) */
  rows: [
    { label: "登壇企業", text: "業界の第一人者・大手企業と、御社" },
    { label: "BOND（運営）", text: "集客・配信" },
    { label: "参加者", text: "課題を持つ企業" },
    { label: "御社へお届け", text: "見込み客の情報" },
  ],
};

/** 役割分担 */
const bondTasks: { title: string; icon: string }[] = [
  { title: "テーマ設計", icon: "M24 6 a13 13 0 0 1 8 23 v5 H16 v-5 a13 13 0 0 1 8 -23 Z M18 40 H30" },
  { title: "タイトル設計", icon: "M8 10 H40 M24 10 V40 M17 40 H31 M8 10 V16 M40 10 V16" },
  { title: "講演の構成づくり", icon: "M10 6 H38 V42 H10 Z M17 16 H31 M17 24 H31 M17 32 H26" },
  { title: "集客", icon: "M8 19 V29 H15 L34 38 V10 L15 19 Z M15 29 L18 41 H24 L21 32 M39 20 V28" },
  { title: "当日の配信", icon: "M6 8 H42 V34 H6 Z M20 15 L30 21 L20 27 Z M16 41 H32" },
  { title: "リードの納品", icon: "M12 10 H36 V42 H12 Z M19 6 H29 V14 H19 Z M18 24 L21 27 L26 21 M18 34 H30" },
];
const clientTasks: { title: string; icon: string }[] = [
  { title: "企画の打ち合わせ", icon: "M6 8 H32 V26 H18 L11 33 V26 H6 Z M37 17 H42 V34 H38 V40 L31 34 H21 V31" },
  { title: "Zoomで録画した講演動画の納品", icon: "M6 13 H30 V35 H6 Z M30 21 L42 14 V34 L30 27 Z" },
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

const flow: { title: string; body?: string }[] = [
  { title: "お問い合わせ" },
  { title: "企画の打ち合わせ", body: "テーマ、タイトル、構成を一緒に決めます" },
  { title: "講演動画の納品" },
  { title: "カンファレンスの配信" },
  { title: "リードのお届け" },
];

const faq = [
  {
    q: "有効リードとは何ですか?",
    a: "企業に所属する方からのお申し込みです。個人やフリーランスの方、フリーアドレスでのお申し込みは請求の対象になりません。",
  },
  {
    q: "リードが集まらなかった場合も費用はかかりますか?",
    a: "かかりません。固定費は0円で、有効リードの分だけお支払いいただきます。",
  },
  {
    q: "競合も同じ回に出ますか?",
    a: "1ジャンル1商材までとしているため、競合するサービスは同じ回に出ません。",
  },
  {
    q: "講演の内容が決まっていなくても相談できますか?",
    a: "はい。テーマやタイトルから一緒に考えます。",
  },
  {
    q: "リードは他の登壇企業にも渡りますか?",
    a: "カンファレンス本編のお申し込み情報は、登壇企業に共有されます。開催後に御社の専用QRコードから入ったお申し込みは、他社に渡りません。",
  },
];

/* ------------------------------------------------------------------ 部品 */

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

/** 役割分担の線画アイコン */
function TaskIcon({ d, className }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinejoin="round">
      <path d={d} />
    </svg>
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
            { name: NAME, url: localePath(PATH, locale) },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: NAME,
            alternateName: ["BOND EXPO"],
            serviceType: "完全成果報酬型のオンラインカンファレンス",
            url: `${site.url.replace(/\/$/, "")}/ja${PATH}`,
            audience: { "@type": "BusinessAudience", audienceType: "AI企業・SaaS企業・セキュリティ関連企業" },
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
                unitText: "有効リード1件",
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

      <WebinarHeader name={NAME} items={navItems} />

      {/* 1. ファーストビュー */}
      <section id="top" className="relative isolate overflow-x-clip bg-white">
        <HeroBackground />
        <Container className="pb-32 pt-14 md:pb-44 md:pt-24">

          <h1 className="font-black leading-[1.45] tracking-[0.03em] text-ink">
            <Reveal as="span" variant="up" className="block text-[clamp(0.95rem,4.6vw,1.1rem)] md:text-[clamp(1.1rem,2.6vw,2.1rem)]">
              <span className="inline-block whitespace-nowrap bg-brand-500 px-3 py-1.5 text-white sm:px-4">{NAME}</span>
            </Reveal>
            <Reveal as="span" variant="up" delay={80} className="mt-6 block text-[clamp(1.15rem,2.2vw,1.75rem)] md:mt-7 [word-break:auto-phrase]">
              リード獲得とブランディングを両立する
            </Reveal>
            <Reveal as="span" variant="up" delay={160} className="mt-2 block text-[clamp(1.4rem,7.2vw,1.75rem)] leading-[1.35] md:text-[clamp(1.75rem,3.8vw,3.1rem)]">
              <span className="text-brand-500">完全成果報酬型</span>の
              <br />
              <span className="whitespace-nowrap">オンラインカンファレンス</span>
            </Reveal>
          </h1>

          <Reveal variant="up" delay={300}>
            {/* 特徴。ボタンと見分けがつくよう、枠で囲まず文字と線だけで見せる */}
            <ul className="mt-7 flex flex-col gap-3 font-black text-ink sm:flex-row sm:items-center sm:gap-0">
              <li className="flex items-baseline gap-2 whitespace-nowrap border-l-4 border-brand-500 pl-4 leading-none sm:pr-7">
                <span className="text-base md:text-xl">有効リード</span>
                <span className="tabular-nums tracking-tight text-brand-500">
                  <span className="text-[2.75rem] md:text-[3.5rem]">5,000</span>
                  <span className="text-xl tracking-normal md:text-[1.75rem]">円〜</span>
                </span>
              </li>
              <li className="flex items-center whitespace-nowrap border-l-4 border-brand-500 py-1.5 pl-4 text-[1.35rem] leading-none sm:py-3.5 sm:pl-6 md:text-[1.75rem]">
                比較検討されない構造
              </li>
            </ul>
            <p className="mt-5 text-base font-black leading-[1.7] tracking-[0.02em] text-ink md:text-xl">
              <span className="inline-block text-brand-500">AI/業務効率化/セキュリティ</span>
              <span className="inline-block">に興味のあるリードを獲得</span>
            </p>
          </Reveal>

          <div className="mt-9">
            <LeadButtons />
          </div>
        </Container>
        {/* 下端の斜めの帯 */}
        <svg aria-hidden="true" viewBox="0 0 1440 140" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full md:h-28">
          <polygon points="0,140 0,128 1440,10 1440,34 0,140" fill="#7A1E35" className="wb-band" />
          <polygon points="0,140 1440,44 1440,140" fill="#FFFFFF" />
        </svg>
      </section>

      {/* 共催企業のロゴと過去の開催例 */}
      <section id="cases" aria-label="共催企業と過去の開催例" className="scroll-mt-16 bg-white pb-14 pt-4 md:scroll-mt-20 md:pb-20 md:pt-6">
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
        {/* 過去の開催例。スマホは縦に長くならないよう横にスワイプして見せる */}
        <Container className="mt-10 md:mt-14">
          <Reveal variant="up">
            <h2 className="flex items-center justify-center gap-4 text-lg font-black tracking-[0.06em] text-ink md:text-xl">
              <span aria-hidden="true" className="h-px w-8 bg-brand-500" />
              過去の開催例
              <span aria-hidden="true" className="h-px w-8 bg-brand-500" />
            </h2>
          </Reveal>
          <ul className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-3 sm:-mx-6 sm:scroll-px-6 sm:px-6 md:mx-0 md:mt-8 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
            {cases.map((c, i) => (
              <li key={c.image} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
                <Reveal variant="up" delay={i * 140} className="flex h-full flex-col border border-ink/10 bg-white">
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#EDEDED]">
                    <Image src={c.image} alt={`過去の開催例：${c.title}`} fill sizes="(min-width: 768px) 33vw, 80vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col px-5 py-5 md:px-6">
                    <p className="text-sm font-bold tracking-[0.06em] text-brand-500">{c.partner}</p>
                    <h3 className="mt-2 text-base font-bold leading-[1.7] text-ink [word-break:auto-phrase]">{c.title}</h3>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 2. こんなお悩みはありませんか? */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Problems">こんなお悩みはありませんか?</Heading>
          <ul className="mx-auto mt-16 grid max-w-[1200px] gap-y-14 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-16 md:mt-20 lg:grid-cols-4">
            {problems.map((p, i) => (
              <li key={p.text} className="h-full">
                <Reveal variant="up" delay={i * 120} className="relative flex h-full flex-col items-center border border-ink/10 bg-white px-3 pb-12 pt-14 text-center md:px-5 md:pt-16">
                  {/* 番号の吹き出し */}
                  <span className="absolute left-1/2 top-0 grid h-[4.5rem] w-[4.5rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-500 text-white md:h-24 md:w-24">
                    <span className="flex flex-col items-center leading-none">
                      <span className="text-[11px] font-bold tracking-[0.15em] md:text-sm">お悩み</span>
                      <span className="mt-1 text-[1.75rem] font-black tabular-nums md:text-[2.5rem]">{i + 1}</span>
                    </span>
                    <span aria-hidden="true" className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-brand-500" />
                  </span>
                  <ProblemIllust
                    kind={p.kind}
                    className="h-32 w-auto scale-90 transition-transform duration-700 ease-expo group-data-[visible=true]/reveal:scale-100 md:h-40"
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
        </Container>
      </section>

      {/* 3. BONDオンラインカンファレンスとは */}
      <section id="overview" className="scroll-mt-24 bg-white py-20 md:py-28">
        <Container>
          <Heading en="Service">
            <span className="inline-block">BONDオンライン</span>
            <span className="inline-block">カンファレンスとは</span>
          </Heading>
          <Reveal variant="up" delay={100} className="mx-auto mt-7 max-w-[46rem] space-y-1 text-base font-medium leading-[2] text-ink/80 md:text-center md:text-[17px]">
            {overview.lead.map((t) => (
              <p key={t}>{t}</p>
            ))}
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

      {/* 4. 選ばれる3つの理由。図と文を左右交互に並べる */}
      <section id="reasons" className="scroll-mt-16 md:scroll-mt-20 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Reasons">選ばれる3つの理由</Heading>
          <ol className="mx-auto mt-12 max-w-[1120px] space-y-6 md:mt-16 md:space-y-10">
            {reasons.map((r, i) => (
              <li key={r.title}>
                <Reveal variant="up" className="grid items-center bg-white md:grid-cols-2">
                  <div className={`px-6 pb-2 pt-8 md:px-10 md:py-10 lg:px-14 ${i % 2 ? "md:order-2" : ""}`}>
                    <p className="flex items-center gap-4 text-brand-500">
                      <span className="text-[3rem] font-black leading-none tabular-nums md:text-[4rem]">{String(i + 1).padStart(2, "0")}</span>
                      <span aria-hidden="true" className="h-[3px] w-14 origin-left scale-x-0 bg-brand-500 transition-transform delay-200 duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100" />
                    </p>
                    <h3 className="mt-5 text-[clamp(1.4rem,2.5vw,1.9rem)] font-black leading-[1.55] tracking-[0.02em] text-ink [word-break:auto-phrase]">
                      <span className="[&>span]:inline-block">
                        <Emphasis text={r.title} />
                      </span>
                    </h3>
                    <p className="mt-4 text-base leading-[1.95] text-ink/75 [word-break:auto-phrase] md:text-[17px]">{r.body}</p>
                  </div>
                  <div className="p-5 md:p-8">
                    <r.Figure className="h-auto w-full" />
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 5. 役割分担 */}
      <section className="bg-white py-20 md:py-28">
        <Container>
          <Heading en="Roles">
            <span className="inline-block">企画は一緒に。</span>
            <span className="inline-block">御社の作業は動画の納品だけ</span>
          </Heading>
          <Reveal variant="up" className="mx-auto mt-12 max-w-[1120px] md:mt-16 lg:grid lg:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)] lg:items-center">
            {/* BOND: 6つの作業をアイコンで並べる */}
            <div className="bg-brand-500 px-5 pb-16 pt-9 text-white md:px-10 md:pt-12 lg:py-14 lg:pr-20">
              <h3 className="text-xl font-black tracking-[0.06em] md:text-2xl">BONDが行うこと</h3>
              <ul className="mt-7 grid grid-cols-2 gap-px bg-white/25 sm:grid-cols-3">
                {bondTasks.map((t) => (
                  <li key={t.title} className="flex flex-col items-center gap-4 bg-brand-500 px-1 py-7 text-center md:py-9">
                    <TaskIcon d={t.icon} className="h-11 w-11 md:h-12 md:w-12" />
                    <span className="text-[15px] font-black leading-snug tracking-[0.02em] md:text-lg">{t.title}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* 御社: 白いカードを手前に重ねる */}
            <div className="relative mx-4 -mt-8 bg-white px-6 py-8 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.4)] md:mx-10 md:px-9 md:py-10 lg:mx-0 lg:-ml-12 lg:mt-0">
              <h3 className="text-xl font-black tracking-[0.04em] text-brand-500 md:text-2xl">御社にお願いすること</h3>
              <ul className="mt-6 space-y-5">
                {clientTasks.map((t) => (
                  <li key={t.title} className="flex items-center gap-5 border-t border-ink/15 pt-5">
                    <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500">
                      <TaskIcon d={t.icon} className="h-8 w-8" />
                    </span>
                    <span className="text-lg font-black leading-[1.6] text-ink [word-break:auto-phrase]">{t.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 6. ご利用の流れ */}
      <section id="flow" className="scroll-mt-16 md:scroll-mt-20 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Flow">ご利用の流れ</Heading>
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
                    {i + 1}
                  </span>
                  <div className="lg:mt-6">
                    <p className="text-sm font-black tracking-[0.12em] text-brand-500">STEP{i + 1}</p>
                    <h3 className="mt-1 text-lg font-black leading-[1.6] tracking-[0.04em] text-ink [word-break:auto-phrase]">{f.title}</h3>
                    {f.body ? <p className="mt-2 text-base leading-[1.9] text-ink/75">{f.body}</p> : null}
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      {/* 7. よくある質問 */}
      <section id="faq" className="scroll-mt-16 md:scroll-mt-20 bg-white py-20 md:py-28">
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

      {/* 8. お問い合わせ(背景はファーストビューと同じ写真) */}
      <section id="contact" className="relative isolate scroll-mt-24 overflow-hidden py-24 md:py-32">
        <HeroBackground haze="strong" />
        <Container className="text-center">
          <Reveal variant="up">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-brand-500">Contact</p>
            <h2 className="mx-auto mt-7 max-w-3xl text-[clamp(1.5rem,3vw,2.25rem)] font-black leading-[1.7] tracking-[0.04em] text-ink [word-break:auto-phrase]">
              御社のジャンルの枠は、<span className="text-brand-500">1つだけ</span>です。
            </h2>
            <p className="mt-3 text-base font-bold leading-[1.9] text-ink md:text-lg">まずは空き状況をお問い合わせください。</p>
          </Reveal>
          <Reveal variant="up" delay={150} className="mx-auto mt-12 max-w-3xl bg-white px-5 py-8 text-left shadow-[0_24px_60px_-30px_rgba(0,0,0,0.35)] sm:px-8 md:mt-14 md:px-12 md:py-12">
              <ServiceLeadForm
                service="webinar"
                accent="wine"
                square
                topics={[]}
                privacyHref={localePath("/privacy", locale)}
              />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
