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
import { LeadButtons } from "@/components/webinar/LeadButtons";
import { ProblemIllust, type ProblemKind } from "@/components/webinar/ProblemIllust";
import { LogoMarquee } from "@/components/webinar/LogoMarquee";
import { ServiceLeadForm } from "@/components/contact/ServiceLeadForm";
import { ReasonIconFocus, ReasonIconQr, ReasonIconStage, ReasonIconYen } from "@/components/webinar/Graphics";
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

/** 選ばれる理由 */
const reasons = [
  { Icon: ReasonIconFocus, title: "比較検討されない", body: "1ジャンル1商材まで。同じ回に、競合するサービスは並びません。" },
  { Icon: ReasonIconStage, title: "ブランディングになる", body: "業界の第一人者や大手企業と同じ舞台に登壇し、御社の信頼を高めます。" },
  { Icon: ReasonIconYen, title: "完全成果報酬", body: "固定費は0円。お支払いは、有効リードの分だけです。" },
  {
    Icon: ReasonIconQr,
    title: "開催後も使える",
    body: "開催後1か月間、自社のセミナーとして配信できます。専用QRコードからの申込情報が、他社に渡ることはありません。",
  },
];

const WINE = "#7A1E35";

/** BONDオンラインカンファレンスとは */
const overview = {
  lead: [
    "業界の第一人者や大手企業と共催する、オンラインカンファレンスです。",
    "参加者に役立つ講演で、課題を持つ企業を集めます。",
    "講演を通じて御社の信頼を高めながら、見込み客の情報をお届けします。",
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
const bondTasks = ["テーマ設計", "タイトル設計", "講演の構成づくり", "集客", "当日の配信", "リードの納品"];
const clientTasks = ["企画の打ち合わせ", "Zoomで録画した講演動画の納品"];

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

/** 「BONDが行うこと」「御社にお願いすること」の一覧 */
function TaskList({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 space-y-3">
      {items.map((t) => (
        <li key={t} className="flex items-center gap-3 border-b border-ink/10 pb-3 text-base font-bold leading-[1.7] text-ink md:text-lg">
          <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center bg-brand-500 text-white">
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.6}>
              <path d="M3 8.5l3.2 3L13 4.5" />
            </svg>
          </span>
          {t}
        </li>
      ))}
    </ul>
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

      {/* 1. ファーストビュー */}
      <section className="relative isolate overflow-x-clip bg-white">
        <HeroBackground />
        <Container className="pb-32 pt-14 md:pb-44 md:pt-24">

          <h1 className="font-black leading-[1.45] tracking-[0.03em] text-ink">
            <Reveal as="span" variant="up" className="block text-[clamp(1.15rem,2.2vw,1.75rem)] [word-break:auto-phrase]">
              リード獲得とブランディングを両立する
            </Reveal>
            <Reveal as="span" variant="up" delay={80} className="mt-2 block text-[clamp(1.4rem,7.2vw,1.75rem)] leading-[1.35] md:text-[clamp(1.75rem,3.8vw,3.1rem)]">
              <span className="text-brand-500">完全成果報酬型</span>の
              <br />
              <span className="whitespace-nowrap">オンラインカンファレンス</span>
            </Reveal>
            <Reveal as="span" variant="up" delay={160} className="mt-6 block text-[clamp(0.95rem,4.6vw,1.1rem)] md:text-[clamp(1.1rem,2.6vw,2.1rem)] md:mt-7">
              <span className="inline-block whitespace-nowrap bg-brand-500 px-3 py-1.5 text-white sm:px-4">{NAME}</span>
            </Reveal>
          </h1>

          <Reveal variant="up" delay={300}>
            <ul className="mt-8 flex flex-col gap-2 font-black text-brand-500 sm:flex-row sm:flex-wrap sm:gap-3">
              <li className="flex items-center justify-center gap-2 whitespace-nowrap border-[3px] border-brand-500 bg-white px-4 py-3 leading-none sm:px-6">
                <span className="text-base md:text-lg">有効リード</span>
                <span className="tabular-nums tracking-tight">
                  <span className="text-[2.5rem] md:text-[3rem]">5,000</span>
                  <span className="text-xl tracking-normal md:text-2xl">円〜</span>
                </span>
              </li>
              <li className="flex items-center justify-center whitespace-nowrap border-[3px] border-brand-500 bg-white px-4 py-4 text-xl leading-none sm:px-6 md:text-2xl">
                比較検討されない構造
              </li>
            </ul>
            <p className="mt-4 inline-block bg-white/80 px-3 py-1.5 text-[15px] font-bold leading-[1.7] tracking-[0.02em] text-ink sm:text-lg md:text-xl">
              AI企業/SaaS企業/<wbr />
              <span className="whitespace-nowrap">セキュリティ関連企業</span>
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

      {/* 4. 選ばれる4つの理由 */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Reasons">選ばれる4つの理由</Heading>
          <ol className="mt-20 grid mx-auto max-w-[1080px] gap-x-8 gap-y-20 md:mt-24 md:grid-cols-2">
            {reasons.map((r, i) => (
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
                        <r.Icon className="h-9 w-9" />
                      </span>
                    </span>
                    <h3 className="mt-6 text-[clamp(1.6rem,2.8vw,2.1rem)] font-black leading-[1.45] text-brand-500">
                      <span className="box-decoration-clone shadow-[inset_0_-0.32em_0_#FBEAEE]">{r.title}</span>
                    </h3>
                    <p className="mt-6 border-t border-dashed border-ink/15 pt-6 text-base leading-[1.95] text-ink/75">{r.body}</p>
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
          <Reveal variant="up" className="mx-auto mt-12 grid max-w-[1000px] border-2 border-brand-500 bg-white md:mt-16 md:grid-cols-2">
            <div className="flex flex-col">
              <h3 className="bg-brand-500 px-6 py-4 text-xl font-black tracking-[0.06em] text-white md:px-10 md:text-2xl">BONDが行うこと</h3>
              <div className="px-6 pb-9 pt-2 md:px-10 md:pb-12">
                <TaskList items={bondTasks} />
              </div>
            </div>
            <div className="flex flex-col bg-[#F7F7F7]">
              <h3 className="border-y-2 border-brand-500 bg-white px-6 py-[0.875rem] text-xl font-black tracking-[0.06em] text-brand-500 md:border-l-2 md:border-t-0 md:px-10 md:pb-[0.875rem] md:pt-4 md:text-2xl">
                御社にお願いすること
              </h3>
              <div className="flex-1 px-6 pb-9 pt-2 md:border-l md:border-ink/10 md:px-10 md:pb-12">
                <TaskList items={clientTasks} />
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* 6. ご利用の流れ */}
      <section className="bg-[#F7F7F7] py-20 md:py-28">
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
