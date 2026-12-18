import type { Metadata } from "next";
import { Caveat, JetBrains_Mono } from "next/font/google";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TalentCommunity } from "@/components/services/TalentCommunity";
import { TalentIdeal } from "@/components/services/TalentIdeal";
import { TalentContract } from "@/components/services/TalentContract";
import { TalentProjects } from "@/components/services/TalentProjects";
import { TalentReasons } from "@/components/services/TalentReasons";
import { SoftBlobs, TalentSectionTitle } from "@/components/services/TalentSectionTitle";
import { TalentFaq, talentFaqItems } from "@/components/services/TalentFaq";
import { JsonLd } from "@/components/seo/JsonLd";
import { Spotlight } from "@/components/services/TalentMotion";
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

/** 手書き風の数字(01 など) */
const script = Caveat({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-lp-script",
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
        "セキュプロは、セキュリティ人材に特化した案件紹介エージェントです。エンジニアからコンサルタントまで、短時間のスポット案件から長期の高単価案件まで。案件探しから単価交渉まで一気通貫でサポートし、働き方はあなたに合わせます。",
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
    <div className={`${mono.variable} ${script.variable} bg-[#FAF7F8] font-sans text-ink`}>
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
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 text-ink backdrop-blur">
        <Container className="flex h-14 items-center gap-3 md:h-16">
          <a href="#top" className="flex shrink-0 items-center gap-2 transition-colors hover:text-brand-500">
            <span className="whitespace-nowrap text-lg font-black tracking-[0.04em] md:text-xl">セキュプロ</span>
            <span className="whitespace-nowrap border border-brand-500 px-1.5 py-px text-[10px] font-bold text-brand-500 md:text-[11px]">
              個人向け
            </span>
          </a>
          <nav aria-label="ページ内目次" className="ml-8 hidden lg:block">
            <ul className="flex items-center gap-2">
              {[
                { href: "#reason", label: "選ばれる理由" },
                { href: "#community", label: "コミュニティ" },
                { href: "#faq", label: "よくある質問" },
              ].map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="px-3 py-2 text-sm font-bold text-ink transition-colors hover:text-brand-500">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="ml-auto flex items-center gap-2 md:gap-3">
            <a
              href={localePath("/services/ciso", locale)}
              className="inline-flex h-10 items-center whitespace-nowrap border border-ink/25 px-3 text-[13px] font-bold text-ink transition-colors hover:border-brand-500 hover:text-brand-500 md:px-4 md:text-sm"
            >
              法人の方<span className="hidden sm:inline">はこちら</span>
            </a>
            <a
              href={`#${FORM_ID}`}
              className="inline-flex h-10 items-center gap-1.5 whitespace-nowrap bg-brand-500 px-3 text-[13px] font-bold text-white transition-colors hover:bg-brand-600 md:px-5 md:text-sm"
            >
              <span>
                無料で登録<span className="hidden sm:inline">する</span>
              </span>
              <span aria-hidden="true" className="hidden sm:inline">
                →
              </span>
            </a>
          </div>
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
          <div className="w-full min-w-0 max-w-3xl text-center lg:text-left">
            <h1 className="[word-break:auto-phrase]">
              <span className="block overflow-hidden pb-2">
                <span className="block animate-line-up text-[clamp(1.9rem,4.8vw,3.25rem)] font-black leading-[1.35] tracking-[0.02em] text-ink [animation-delay:0.15s]">
                  <span className="relative inline-block text-brand-500">
                    セキュリティ専門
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
                  の
                  <br className="sm:hidden" />
                  案件を紹介
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="mt-3 block animate-line-up text-[clamp(1.05rem,2.4vw,1.5rem)] font-bold leading-[1.6] text-ink [animation-delay:0.35s]">
                  案件探しから単価交渉まで
                  <br className="sm:hidden" />
                  一気通貫でサポート
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl animate-fade-up text-[clamp(0.95rem,1.6vw,1.075rem)] font-medium leading-[2] text-ink/80 [animation-delay:0.6s] [text-shadow:0_1px_14px_rgba(255,255,255,0.95)] lg:mx-0">
              エンジニアからコンサルタントまで、
              <br />
              短時間のスポット案件から
              <br className="sm:hidden" />
              長期の高単価案件まで。
              <br />
              ご経験とご希望の働き方に合わせて、
              <br className="sm:hidden" />
              案件をご紹介します。
            </p>

            {/* 下の登録フォームへ */}
            <div id="hero-cta" className="mt-10 animate-fade-up [animation-delay:1.2s]">
              <a
                href={`#${FORM_ID}`}
                className="inline-flex w-full items-center justify-center gap-4 bg-brand-500 px-10 py-5 text-white transition-colors hover:bg-brand-600 sm:w-auto sm:min-w-[22rem] sm:px-14 sm:py-6"
              >
                <span className="flex flex-col items-center leading-tight">
                  <span className="text-[clamp(1.15rem,2.2vw,1.4rem)] font-black tracking-[0.06em]">無料で登録する</span>
                  <span className="mt-1.5 text-[12px] font-bold tracking-[0.04em] text-white/85">入力は3項目だけ・約1分</span>
                </span>
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 text-lg">
                  ↓
                </span>
              </a>
            </div>
          </div>

        </Container>
      </section>

      {/* ========== 2. 時間も報酬も 納得できる働き方を ========== */}
      <section id="ideal" className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28">
        <SoftBlobs />
        <Container>
          <TalentIdeal />
        </Container>
      </section>

      {/* ========== 3. セキュプロが選ばれる理由 ========== */}
      <section id="reason" className="relative isolate scroll-mt-20 overflow-hidden bg-[#F7F1F3] py-20 md:py-28">
        <TalentReasons />
      </section>

      {/* ========== 3.5 プロジェクト(案件の例) ========== */}
      <section id="project" className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(122,30,53,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(122,30,53,0.045)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
        />
        <Container>
          <TalentSectionTitle ja="プロジェクト" lead="あなたのスキルを活かせる案件の一例です" />
        </Container>
        <Reveal variant="up" className="mt-10 md:mt-12">
          <TalentProjects />
        </Reveal>
        <Container>
          <p className="mx-auto mt-8 max-w-3xl text-center text-[12px] leading-[1.9] text-ink/55">
            ※掲載している案件はイメージです。単価・業務内容・稼働条件はいずれも例であり、実際の条件は案件やご経験により異なります。
          </p>
        </Container>
      </section>

      {/* ========== 3.8 契約について ========== */}
      <section id="contract" className="relative isolate scroll-mt-20 bg-[#F7F1F3] py-16 md:py-20">
        <Container>
          <TalentContract />
        </Container>
      </section>

      {/* ========== 4. セキュプロコミュニティ ========== */}
      <section id="community" className="relative isolate scroll-mt-20 overflow-hidden py-20 md:py-28">
        <SoftBlobs />
        <Container>
          <TalentCommunity joinHref={COMMUNITY_JOIN_HREF} />
        </Container>
      </section>

      {/* ========== 5. よくある質問 ========== */}
      <section id="faq" className="relative isolate scroll-mt-20 overflow-hidden pb-24 pt-8 md:pb-32 md:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(122,30,53,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(122,30,53,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_top,black,transparent_80%)]"
        />
        <Container>
          <TalentSectionTitle ja="よくある質問" />
          <Reveal variant="up" className="mt-10 md:mt-14">
            <TalentFaq />
          </Reveal>
        </Container>
      </section>

      {/* ========== 6. 無料登録 ========== */}
      <section id={FORM_ID} className="relative isolate scroll-mt-14 overflow-hidden py-20 text-ink md:scroll-mt-16 md:py-28">
        <LightBackdrop />
        <Container className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16">
          <Reveal variant="blur" className="text-center lg:text-left">
            <p className="text-[13px] font-bold tracking-[0.14em] text-brand-500">無料登録</p>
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
