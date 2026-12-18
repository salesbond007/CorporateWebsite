import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SecuproMark } from "@/components/services/SecuproMark";
import { TalentFlowDiagram } from "@/components/services/TalentFlowDiagram";
import { TalentCommunity } from "@/components/services/TalentCommunity";
import { TalentFaq, talentFaqItems } from "@/components/services/TalentFaq";
import { JsonLd } from "@/components/seo/JsonLd";
import { Spotlight, Tilt } from "@/components/services/TalentMotion";
import { TalentIsoIllust } from "@/components/services/TalentIsoIllust";
import { Ecosystem, SupportSteps } from "@/components/services/TalentSupport";
import { TalentIncome } from "@/components/services/TalentIncome";
import { TalentFloatingCta } from "@/components/services/TalentFloatingCta";
import { TalentRegisterForm } from "@/components/contact/TalentRegisterForm";
import { pageMetadata } from "@/lib/seo";
import { localePath } from "@/i18n/path";
import { isLocale } from "@/i18n/config";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-lp-mono",
  display: "swap",
});

const PATH = "/services/security-talent";
const FORM_ID = "register";
/**
 * コミュニティの参加先。参加用のページ(Slack・Discord・申し込みフォームなど)ができたら差し替える。
 * それまではLP下部の登録フォームへ案内する。
 */
const COMMUNITY_JOIN_HREF = `#${FORM_ID}`;

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isLocale(params.locale)) return {};
  return {
    ...pageMetadata({
      title: "セキュリティ人材に特化した案件紹介エージェント｜セキュプロ",
      description:
        "セキュプロは、セキュリティ人材に特化した案件紹介エージェントです。エンジニアからコンサルタントまで、1時間のスポット相談から長期の高単価案件まで。案件探しから単価交渉まで一気通貫でサポートし、働き方はあなたに合わせます。",
      path: PATH,
      locale: params.locale,
    }),
    // 制作中のため、公開準備が整うまでは検索結果に出さない
    robots: { index: false, follow: false },
  };
}

/* ============================================================ 小さな部品 */

type IconName = "code" | "briefcase" | "clock" | "yen" | "handshake" | "spark";

function Icon({ name, className }: { name: IconName; className?: string }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      {name === "code" ? (
        <g {...p}>
          <path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14" />
        </g>
      ) : name === "briefcase" ? (
        <g {...p}>
          <rect x="3.5" y="7" width="17" height="12" />
          <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" />
        </g>
      ) : name === "clock" ? (
        <g {...p}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </g>
      ) : name === "yen" ? (
        <g {...p}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.5 7.5L12 12l3.5-4.5M12 12v5M9 12.5h6M9 15h6" />
        </g>
      ) : name === "handshake" ? (
        <g {...p}>
          <path d="M3 11l4-4 3 1 2-1.5L17 7l4 4" />
          <path d="M7 7l-1 6 5 5c.8.8 2 .8 2.6 0l4.4-4.4c.7-.7.7-1.8 0-2.5L14 8" />
          <path d="M10 14l2 2M12 12l2 2" />
        </g>
      ) : (
        <g {...p}>
          <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6" />
        </g>
      )}
    </svg>
  );
}

/* ------------------------------------------------------------ 共通の部品 */

/** 英字ラベル用の等幅フォント(ページのルートで --font-lp-mono を設定) */
const MONO = "[font-family:var(--font-lp-mono),ui-monospace,monospace]";

/** 見出しの上の小さなラベル: [02] ── STRUCTURE / 日本語 */
function Eyebrow({
  no,
  en,
  ja,
  dark = false,
}: {
  no: string;
  en: string;
  /** 見出しと同じ言葉になる場合は省略する */
  ja?: string;
  dark?: boolean;
}) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p
        className={`${MONO} flex items-center gap-3 text-[11px] font-medium tracking-[0.22em] ${dark ? "text-[#F28BA6]" : "text-brand-400"}`}
      >
        <span>[{no}]</span>
        <span
          aria-hidden="true"
          className="h-px w-8 origin-left scale-x-0 bg-current opacity-50 transition-transform delay-300 duration-700 group-data-[visible=true]/reveal:scale-x-100"
        />
        <span>{en}</span>
      </p>
      {ja ? (
        <p className={`text-[13px] font-bold ${dark ? "text-white/60" : "text-ink/55"}`}>{ja}</p>
      ) : null}
    </div>
  );
}

/** 暗い背景: オーロラ状の光 + グリッド線 + 奥行きのある床のグリッド */
/** 薄いローズの、シンプルな背景 */
function LightBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#FBF4F6]">
      <div className="absolute -right-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-[#F7DDE4] opacity-70 blur-[110px]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(122,30,53,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(122,30,53,0.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]" />
    </div>
  );
}

/** 暗い背景の上のガラス風タグ */
function Tag({
  icon,
  children,
  delay = 0,
  light = false,
}: {
  icon: IconName;
  children: React.ReactNode;
  delay?: number;
  /** 明るい背景の上で使うとき */
  light?: boolean;
}) {
  return (
    <li
      style={{ animationDelay: `${delay}ms` }}
      className={`inline-flex animate-pop-in items-center gap-2 border py-1.5 pl-1.5 pr-4 text-[13px] font-bold backdrop-blur-md transition hover:-translate-y-0.5 ${light ? "border-brand-100 bg-white/85 text-ink hover:border-brand-300" : "border-white/[0.12] bg-white/[0.06] text-white/85 hover:border-[#F28BA6]/50 hover:bg-white/10"}`}
    >
      <span className="grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,#F28BA6,#A83B57)] text-white">
        <Icon name={icon} className="h-3.5 w-3.5" />
      </span>
      {children}
    </li>
  );
}

/* ================================================================ ページ */

export default function SecurityTalentPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;

  return (
    <div className={`${mono.variable} bg-[#FAF7F8] font-sans text-ink`}>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: talentFaqItems.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      {/* ========== LPヘッダー ========== */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0E0407]/95 text-white backdrop-blur-xl">
        <Container className="flex h-14 items-center gap-3 md:h-16">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <SecuproMark ring className="h-9 w-9 md:h-10 md:w-10" />
            <span className="leading-tight">
              <span className="block whitespace-nowrap text-base font-black md:text-lg">セキュプロ</span>
              <span className={`${MONO} hidden text-[9px] tracking-[0.18em] text-white/50 sm:block`}>
                SECURITY TALENT AGENT
              </span>
            </span>
          </a>
          <nav aria-label="ページ内目次" className="ml-6 hidden lg:block">
            <ul className="flex items-center gap-1">
              {[
                { href: "#top", label: "トップ" },
                { href: "#structure", label: "案件が集まる仕組み" },
                { href: "#strength", label: "選ばれる理由" },
                { href: "#support", label: "支援内容" },
                { href: "#community", label: "コミュニティ" },
                { href: "#faq", label: "よくある質問" },
              ].map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="px-3.5 py-2 text-sm font-bold text-white/65 transition hover:bg-white/10 hover:text-white"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={`#${FORM_ID}`}
            className="group relative ml-auto inline-flex h-10 items-center gap-1.5 overflow-hidden bg-[linear-gradient(135deg,#E0577D,#A83B57_55%,#7A1E35)] px-5 text-sm font-bold text-white shadow-[0_0_24px_-4px_rgba(224,87,125,0.7)] transition hover:scale-[1.03] hover:shadow-[0_0_32px_-2px_rgba(224,87,125,0.9)]"
          >
            <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-white/25" />
            無料で登録する
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </Container>
      </header>

      {/* ========== 1. ファーストビュー ========== */}
      <section id="top" className="relative isolate overflow-hidden bg-white text-ink">
        {/* 背景の写真(少しぼかして、ゆっくり動かす) */}
        <div aria-hidden="true" className="absolute inset-0 -z-20 overflow-hidden">
          <Image
            src="/services/security-talent/hero.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="animate-kenburns object-cover object-center blur-[1px] motion-reduce:animate-none"
          />
        </div>
        {/* 文字を読みやすくするための重ね色 */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.82)_38%,rgba(255,255,255,0.3)_62%,rgba(255,255,255,0)_85%)] max-lg:bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(255,255,255,0.82)_40%,rgba(255,255,255,0.9))]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,#FAF7F8,transparent_22%)]"
        />
        <Spotlight />
        <Container className="flex min-h-[calc(100svh-3.5rem)] items-center py-16 md:min-h-[44rem] md:py-24">
          {/* ---- コピー ---- */}
          <div className="min-w-0 max-w-3xl text-center lg:text-left">
            <p
              className={`${MONO} inline-flex animate-pop-in items-center gap-2.5 border border-brand-100 bg-white/80 px-4 py-1.5 text-[11px] tracking-[0.2em] text-brand-500 backdrop-blur`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F28BA6] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F28BA6]" />
              </span>
              FOR SECURITY PROFESSIONALS
            </p>

            <h1 className="mt-7 [word-break:auto-phrase]">
              <span className="block overflow-hidden pb-2">
                <span className="block animate-line-up text-[clamp(1.25rem,4.6vw,1.9rem)] font-bold leading-[1.5] tracking-[0.04em] text-ink [animation-delay:0.15s]">
                  <span className="relative inline-block">
                    セキュリティ人材
                    {/* 手書き風の下線 */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 200 14"
                      preserveAspectRatio="none"
                      className="absolute -bottom-2 left-0 h-3 w-full overflow-visible text-[#F28BA6]"
                    >
                      <path
                        d="M2 9 C 40 3, 70 12, 105 7 S 170 3, 198 8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        pathLength={1}
                        strokeDasharray="1"
                        className="animate-draw [animation-delay:1.1s]"
                      />
                    </svg>
                  </span>
                  に特化した
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="mt-1 block animate-line-up [animation-delay:0.35s]">
                  <span className="block animate-gradient-pan bg-[linear-gradient(100deg,#7A1E35_0%,#A83B57_25%,#E0577D_50%,#A83B57_75%,#7A1E35_100%)] bg-[length:220%_auto] bg-clip-text pb-1 text-[clamp(2.2rem,8.4vw,4rem)] lg:whitespace-nowrap font-black leading-[1.2] tracking-[0.01em] text-transparent">
                    案件紹介
                    <br className="sm:hidden" />
                    エージェント
                  </span>
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl animate-fade-up text-[clamp(0.95rem,1.6vw,1.075rem)] font-medium leading-[2] text-ink/80 [animation-delay:0.6s] [text-shadow:0_1px_14px_rgba(255,255,255,0.95)] lg:mx-0">
              <span className="font-bold text-ink">エンジニアからコンサルタントまで。</span>
              <br />
              1時間のスポット相談から、
              <br className="sm:hidden" />
              長期の高単価案件まで。
              <br />
              案件探しから単価交渉まで
              <br className="sm:hidden" />
              一気通貫でサポートし、
              <br />
              <span className="font-bold text-brand-500">働き方はあなたに合わせます。</span>
            </p>

            <ul className="mt-9 flex flex-wrap justify-center gap-2 lg:justify-start">
              <Tag light icon="code" delay={850}>エンジニア</Tag>
              <Tag light icon="briefcase" delay={950}>コンサルタント</Tag>
              <Tag light icon="clock" delay={1050}>1時間のスポット相談</Tag>
              <Tag light icon="yen" delay={1150}>長期の高単価案件</Tag>
            </ul>

            {/* 下の登録フォームへ */}
            <div id="hero-cta" className="mt-10 flex animate-fade-up flex-col items-center gap-3 [animation-delay:1.2s] sm:flex-row sm:justify-center lg:justify-start">
              <a
                href={`#${FORM_ID}`}
                className="group relative inline-flex w-full items-center justify-center gap-2.5 overflow-hidden bg-[linear-gradient(135deg,#E0577D,#A83B57_55%,#7A1E35)] px-9 py-5 text-[17px] font-black text-white shadow-[0_0_40px_-6px_rgba(224,87,125,0.9)] ring-1 ring-white/25 transition hover:-translate-y-0.5 hover:shadow-[0_0_52px_-4px_rgba(224,87,125,1)] sm:w-auto"
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-white/25" />
                無料で登録する
                <span
                  aria-hidden="true"
                  className="grid h-7 w-7 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-y-0.5"
                >
                  ↓
                </span>
              </a>
              <p className="text-[13px] font-bold text-ink/70">
                <Icon name="spark" className="mr-1 inline h-3.5 w-3.5 text-[#F28BA6]" />
                入力は3項目だけ・約1分
              </p>
            </div>
          </div>

        </Container>
      </section>

      {/* ========== 2. 案件が集まる仕組み ========== */}
      <section id="structure" className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(122,30,53,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(122,30,53,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_80%)]"
        />
        <Container>
          <Reveal variant="blur" className="text-center">
            <Eyebrow no="02" en="STRUCTURE" ja="案件が集まる仕組み" />
            <h2 className="mt-5 text-[clamp(1.45rem,3.4vw,2.35rem)] font-black leading-[1.55] [word-break:auto-phrase]">
              あなたの<span className="text-brand-500">スキル</span>と
              <span className="text-brand-500">働き方</span>に合う
              <br />
              セキュリティ案件をご紹介
            </h2>
          </Reveal>

          <Reveal variant="up" className="mt-10 md:mt-14">
            <div className="mx-auto max-w-4xl bg-[linear-gradient(140deg,#F28BA6,rgba(242,139,166,0.15)_35%,rgba(122,30,53,0.08)_65%,#A83B57)] p-px">
              <TalentFlowDiagram />
            </div>
          </Reveal>

        </Container>
      </section>

      {/* ========== 3. セキュプロが選ばれる理由 ========== */}
      <section
        id="strength"
        className="relative isolate scroll-mt-20 overflow-hidden py-20 text-ink md:py-28"
      >
        <LightBackdrop />
        <Container>
          <Reveal variant="blur" className="text-center">
            <Eyebrow no="03" en="REASON" />
            <h2 className="mt-5 text-[clamp(1.6rem,3.6vw,2.5rem)] font-black leading-[1.5] [word-break:auto-phrase]">
              <span className="text-brand-500">セキュプロ</span>が選ばれる理由
            </h2>
          </Reveal>

          <ol className="mx-auto mt-12 max-w-5xl space-y-8 md:mt-16 md:space-y-10">
            {[
              {
                no: "01",
                title: (
                  <>
                    あなたの経歴から、
                    <br />
                    <em className="not-italic text-brand-500">案件をつくりにいく</em>
                  </>
                ),
                text: "届いた案件を待つだけではありません。あなたの経歴やスキルをもとに、当社から企業へ提案して案件を生み出します。1人1人の強みに向き合い、活躍できる場をつくります。",
                chips: ["経歴・スキル", "企業へ提案", "活躍できる場"],
                badge: "案件をつくる",
                scene: "create" as const,
              },
              {
                no: "02",
                title: (
                  <>
                    セキュリティ専門だから、
                    <br />
                    <em className="not-italic text-brand-500">ほかでは出会えない案件</em>がある
                  </>
                ),
                text: "規程づくり、監査、取引先チェックシート対応など、一般的なIT案件サイトでは少ない「守りの実務」の案件も扱っています。",
                chips: ["規程づくり", "監査", "取引先チェックシート対応"],
                badge: "守りの実務",
                scene: "defense" as const,
              },
              {
                no: "03",
                title: (
                  <>
                    <em className="not-italic text-brand-500">本業があっても</em>
                    <br />
                    受けられる
                  </>
                ),
                text: "1時間のスポット相談、月20時間から受けられる案件もあります。会社員の副業でも始められます。",
                chips: ["1時間のスポット相談", "月20時間から", "副業でもOK"],
                badge: "本業と両立",
                scene: "sidejob" as const,
              },
            ].map((item, i) => (
              <li key={item.no}>
                <Reveal variant={i % 2 === 1 ? "right" : "left"}>
                  <Tilt max={3}>
                    <article className="group/box relative grid overflow-hidden border border-brand-100/70 bg-white text-ink shadow-[0_30px_60px_-40px_rgba(122,30,53,0.35)] lg:grid-cols-[1fr_1.05fr]">
                      {/* 上のアクセントライン(表示時とホバーで伸びる) */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-[linear-gradient(90deg,#F28BA6,#A83B57,#7A1E35)] transition-transform duration-1000 group-data-[visible=true]/reveal:scale-x-100"
                      />
                      {/* 文章 */}
                      <div
                        className={`flex flex-col justify-center p-7 sm:p-9 md:p-11 ${i % 2 === 1 ? "lg:order-2" : ""}`}
                      >
                        <p className="flex items-center gap-3">
                          <span className={`${MONO} text-[11px] tracking-[0.22em] text-brand-400`}>POINT</span>
                          <span
                            className={`${MONO} bg-[linear-gradient(135deg,#E0577D,#7A1E35)] bg-clip-text text-5xl font-bold leading-none text-transparent`}
                          >
                            {item.no}
                          </span>
                          <span
                            aria-hidden="true"
                            className="h-px max-w-[5rem] flex-1 origin-left scale-x-0 bg-gradient-to-r from-[#E0577D] to-transparent transition-transform delay-500 duration-1000 group-data-[visible=true]/reveal:scale-x-100"
                          />
                        </p>
                        <h3 className="mt-5 text-[clamp(1.3rem,2.4vw,1.7rem)] font-black leading-[1.55] [word-break:auto-phrase]">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-[15px] leading-[2] text-ink/75">{item.text}</p>
                        <ul className="mt-6 flex flex-wrap gap-2">
                          {item.chips.map((c, ci) => (
                            <li
                              key={c}
                              style={{ transitionDelay: `${600 + ci * 120}ms` }}
                              className="translate-y-2 border border-brand-100 bg-white px-3 py-1.5 text-[12px] font-bold text-brand-500 opacity-0 transition duration-500 hover:-translate-y-0.5 hover:border-brand-300 group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100"
                            >
                              {c}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {/* イラスト */}
                      <div
                        className={`relative overflow-hidden bg-[#F3EEF0] ${i % 2 === 1 ? "lg:order-1" : ""}`}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-[linear-gradient(rgba(122,30,53,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(122,30,53,0.06)_1px,transparent_1px)] [background-size:28px_28px]"
                        />
                        <div className="relative scale-90 opacity-0 transition duration-1000 group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100 group-hover/box:scale-[1.03]">
                          <TalentIsoIllust scene={item.scene} className="mx-auto block w-full max-w-[30rem]" />
                        </div>
                        <span className="absolute right-4 top-4 animate-float-y bg-[linear-gradient(135deg,#E0577D,#7A1E35)] px-3 py-1.5 text-[12px] font-black text-white shadow-[0_10px_24px_-10px_rgba(122,30,53,0.8)]">
                          {item.badge}
                        </span>
                      </div>
                    </article>
                  </Tilt>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ========== 4. 副業から独立まで支援 ========== */}
      <section id="support" className="relative isolate scroll-mt-20 overflow-hidden bg-white py-20 md:py-28">
        <Container>
          <Reveal variant="blur" className="text-center">
            <Eyebrow no="04" en="SUPPORT" ja="支援内容" />
            <h2 className="mt-5 text-[clamp(1.5rem,3.4vw,2.4rem)] font-black leading-[1.55] [word-break:auto-phrase]">
              副業から独立まで、
              <br />
              <span className="text-brand-500">案件獲得</span>などいろいろ支援します
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-[2] text-ink/70 [word-break:auto-phrase]">
              副業、フリーランス、独立のための案件獲得など、あなたの段階に合わせて支援します。
            </p>
          </Reveal>
          <div className="mx-auto mt-12 max-w-5xl md:mt-16">
            <SupportSteps />
          </div>

          <div id="income" className="mx-auto mt-16 max-w-5xl scroll-mt-24 md:mt-20">
            <TalentIncome />
          </div>
        </Container>
      </section>

      {/* ========== 5. 独自の経済圏 ========== */}
      <section id="ecosystem" className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28">
        <LightBackdrop />
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal variant="left" className="text-center lg:text-left">
            <div className="lg:[&>div]:items-start">
              <Eyebrow no="05" en="ECOSYSTEM" ja="独自の経済圏" />
            </div>
            <h2 className="mt-5 text-[clamp(1.5rem,3.4vw,2.4rem)] font-black leading-[1.55] [word-break:auto-phrase]">
              セキュリティ人材の
              <br />
              <span className="text-brand-500">独自の経済圏</span>があります
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[2] text-ink/75 lg:mx-0 [word-break:auto-phrase]">
              セキュリティ人材のコミュニティを持っているので、独自の経済圏があります。案件紹介やイベントなど、横のつながりも増えていきます。
            </p>
            <ul className="mt-7 flex flex-wrap justify-center gap-2 lg:justify-start">
              <Tag light icon="briefcase" delay={200}>案件紹介</Tag>
              <Tag light icon="spark" delay={300}>イベント</Tag>
              <Tag light icon="handshake" delay={400}>横のつながり</Tag>
            </ul>
          </Reveal>
          <Reveal variant="scale" delay={150}>
            <Ecosystem />
          </Reveal>
        </Container>
      </section>

      {/* ========== 6. セキュプロコミュニティ ========== */}
      <section id="community" className="relative isolate scroll-mt-20 py-16 md:py-24">
        <Container>
          <Reveal variant="up">
            <TalentCommunity joinHref={COMMUNITY_JOIN_HREF} />
          </Reveal>
        </Container>
      </section>

      {/* ========== 7. よくある質問 ========== */}
      <section id="faq" className="relative isolate scroll-mt-20 overflow-hidden pb-24 pt-8 md:pb-32 md:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(122,30,53,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(122,30,53,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_top,black,transparent_80%)]"
        />
        <Container>
          <Reveal variant="blur" className="text-center">
            <Eyebrow no="07" en="FAQ" />
            <h2 className="mt-5 text-[clamp(1.6rem,3.6vw,2.5rem)] font-black leading-[1.5]">
              よくある<span className="text-brand-500">質問</span>
            </h2>
          </Reveal>
          <Reveal variant="up" className="mt-10 md:mt-14">
            <TalentFaq />
          </Reveal>
        </Container>
      </section>

      {/* ========== 8. 無料登録 ========== */}
      <section id={FORM_ID} className="relative isolate scroll-mt-14 overflow-hidden py-20 text-ink md:scroll-mt-16 md:py-28">
        <LightBackdrop />
        <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16">
          <Reveal variant="blur" className="text-center lg:text-left">
            <div className="lg:[&>div]:items-start">
              <Eyebrow no="08" en="REGISTER" ja="無料登録" />
            </div>
            <h2 className="mt-5 text-[clamp(1.6rem,3.6vw,2.5rem)] font-black leading-[1.5] [word-break:auto-phrase]">
              あなたに合う案件を、
              <br />
              <span className="text-brand-500">まずは無料で</span>
              ご紹介します
            </h2>
            <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              <Tag light icon="spark" delay={200}>入力は3項目だけ</Tag>
              <Tag light icon="handshake" delay={300}>単価交渉もおまかせ</Tag>
              <Tag light icon="clock" delay={400}>働き方はあなたに合わせて</Tag>
            </ul>
          </Reveal>
          <Reveal variant="up" delay={150}>
          <div className="relative mx-auto w-full max-w-[25rem] ">
            {/* 「登録無料」のステッカー */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-6 z-20 grid h-[4.5rem] w-[4.5rem] animate-sticker place-items-center rounded-full bg-[conic-gradient(from_90deg,#F28BA6,#E0577D,#A83B57,#F28BA6)] text-center text-[12px] font-black leading-tight text-white shadow-[0_12px_28px_-10px_rgba(224,87,125,0.9)] ring-4 ring-white md:-right-6"
            >
              登録
              <br />
              無料
            </div>

            {/* 光るグラデーションの枠 */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 bg-[radial-gradient(closest-side,rgba(224,87,125,0.22),transparent)] blur-2xl"
            />
            <div className="bg-[linear-gradient(150deg,#F28BA6,rgba(242,139,166,0.2)_45%,#A83B57)] p-px shadow-[0_40px_80px_-40px_rgba(122,30,53,0.45)]">
              <div className="relative bg-white p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <p className={`${MONO} text-[10px] tracking-[0.2em] text-brand-400`}>REGISTER</p>
                  <p className="inline-flex items-center gap-1 bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-500">
                    <Icon name="spark" className="h-3 w-3" />
                    3項目だけ
                  </p>
                </div>
                <h3 className="mt-3 text-[1.35rem] font-black leading-snug text-ink">まずは無料で登録</h3>
                <p className="mt-1 text-[13px] text-ink/60">あなたに合う案件をご紹介します</p>
                <div className="mt-6">
                  <TalentRegisterForm privacyHref={localePath("/privacy", locale)} />
                </div>
              </div>
            </div>
          </div>
          </Reveal>
        </Container>
      </section>

      <TalentFloatingCta targetId={FORM_ID} hideWhileVisibleId="hero-cta" />
    </div>
  );
}
