import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SecuproMark } from "@/components/services/SecuproMark";
import { TalentFlowDiagram } from "@/components/services/TalentFlowDiagram";
import { TalentCommunity } from "@/components/services/TalentCommunity";
import { TalentFaq, talentFaqItems } from "@/components/services/TalentFaq";
import { JsonLd } from "@/components/seo/JsonLd";
import { Parallax, Spotlight, Tilt } from "@/components/services/TalentMotion";
import { TalentIsoIllust } from "@/components/services/TalentIsoIllust";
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
 * それまではLP上部の登録フォームへ案内する。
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
function DarkBackdrop({ floor = false }: { floor?: boolean }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-[#1A0710]">
      <div className="absolute -left-40 -top-40 h-[36rem] w-[36rem] animate-blob rounded-full bg-[#8E2441] opacity-75 blur-[120px]" />
      <div className="absolute -right-32 top-10 h-[30rem] w-[30rem] animate-blob rounded-full bg-[#C2416A] opacity-35 blur-[120px] [animation-delay:-7s]" />
      <div className="absolute bottom-[-12rem] left-1/3 h-[28rem] w-[28rem] animate-blob rounded-full bg-[#A83B57] opacity-40 blur-[120px] [animation-delay:-13s]" />
      {/* 方眼のライン */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      {/* 床のグリッド(奥行き) */}
      {floor ? (
        <div className="absolute inset-x-[-25%] bottom-[-2px] h-[45%] [perspective:600px]">
          <div className="absolute inset-0 origin-bottom bg-[linear-gradient(rgba(242,139,166,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(242,139,166,0.35)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(to_top,black_10%,transparent_85%)] [transform:rotateX(62deg)]" />
        </div>
      ) : null}
      {/* ゆっくり回る円のライン */}
      <svg viewBox="0 0 600 600" className="absolute -right-48 -top-40 hidden h-[46rem] w-[46rem] animate-spin-slow lg:block">
        <circle cx="300" cy="300" r="292" fill="none" stroke="rgba(242,139,166,0.22)" strokeWidth="1" strokeDasharray="2 9" />
        <circle cx="300" cy="300" r="230" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
        <path d="M300 70 A230 230 0 0 1 530 300" fill="none" stroke="url(#arc)" strokeWidth="2" strokeLinecap="round" />
        <defs>
          <linearGradient id="arc" x1="0" x2="1">
            <stop offset="0" stopColor="#F28BA6" stopOpacity="0" />
            <stop offset="1" stopColor="#F28BA6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

/** 暗い背景の上のガラス風タグ */
function Tag({
  icon,
  children,
  delay = 0,
}: {
  icon: IconName;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <li
      style={{ animationDelay: `${delay}ms` }}
      className="inline-flex animate-pop-in items-center gap-2 border border-white/[0.12] bg-white/[0.06] py-1.5 pl-1.5 pr-4 text-[13px] font-bold text-white/85 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#F28BA6]/50 hover:bg-white/10"
    >
      <span className="grid h-6 w-6 place-items-center rounded-full bg-[linear-gradient(135deg,#F28BA6,#A83B57)] text-white">
        <Icon name={icon} className="h-3.5 w-3.5" />
      </span>
      {children}
    </li>
  );
}

/** フォームの横に浮かぶガラス風の吹き出し(PCのみ) */
function FloatBadge({
  icon,
  children,
  className,
}: {
  icon: IconName;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Parallax depth={22} className={`absolute z-10 hidden xl:block ${className ?? ""}`}>
      <div
        aria-hidden="true"
        className="flex animate-float-y items-center gap-2 border border-white/15 bg-[#2A0C18]/75 px-3.5 py-2.5 text-[13px] font-bold text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)] backdrop-blur-xl"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(135deg,#F28BA6,#A83B57)] text-white">
          <Icon name={icon} className="h-4 w-4" />
        </span>
        {children}
      </div>
    </Parallax>
  );
}

/** 得意な領域が流れていく帯 */
function AreaTicker() {
  const items = [
    "脆弱性診断",
    "ペネトレーションテスト",
    "SOC",
    "CSIRT",
    "インシデント対応",
    "クラウドセキュリティ",
    "ISMS",
    "Pマーク",
    "CISO支援",
    "規程づくり",
    "監査対応",
    "取引先チェックシート",
  ];
  const row = (list: string[]) => (
    <ul className="flex shrink-0 items-center gap-3 pr-3">
      {list.map((t) => (
        <li
          key={t}
          className="whitespace-nowrap border border-white/10 bg-white/[0.05] px-4 py-1.5 text-[13px] font-bold text-white/65"
        >
          <span className="mr-1.5 text-[#F28BA6]">#</span>
          {t}
        </li>
      ))}
    </ul>
  );
  const half = Math.ceil(items.length / 2);
  const first = items.slice(0, half);
  const second = [...items.slice(half), ...items.slice(0, 2)];
  return (
    <div
      aria-hidden="true"
      className="relative space-y-2.5 py-6 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee-slow">
        {row([...first, ...first])}
        {row([...first, ...first])}
      </div>
      <div className="flex w-max animate-marquee-reverse">
        {row([...second, ...second])}
        {row([...second, ...second])}
      </div>
    </div>
  );
}

/** 大きな文字が左右に流れる帯(2段・逆方向) */
function BigMarquee() {
  const word = (
    <span className="flex shrink-0 items-center gap-8 pr-8">
      <span>SECUPRO</span>
      <span className="text-[#F28BA6]">✦</span>
      <span className="text-transparent [-webkit-text-stroke:1.5px_#A83B57]">SECURITY TALENT AGENT</span>
      <span className="text-[#F28BA6]">✦</span>
    </span>
  );
  return (
    <div
      aria-hidden="true"
      className={`${MONO} select-none overflow-hidden py-10 text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-none tracking-tight text-brand-500 md:py-14`}
    >
      <div className="flex w-max animate-marquee">
        {word}
        {word}
        {word}
        {word}
      </div>
      <div className="mt-3 flex w-max animate-marquee-reverse text-[0.55em] text-ink/15">
        {word}
        {word}
        {word}
        {word}
        {word}
        {word}
      </div>
    </div>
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
                { href: "#strength", label: "セキュプロの強み" },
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
      <section
        id="top"
        className="relative isolate overflow-hidden text-white"
      >
        <DarkBackdrop floor />
        <Spotlight />
        <Container className="grid items-center gap-12 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-14 xl:gap-20">
          {/* ---- コピー ---- */}
          <div className="min-w-0 text-center lg:text-left">
            <p
              className={`${MONO} inline-flex animate-pop-in items-center gap-2.5 border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] tracking-[0.2em] text-white/75 backdrop-blur`}
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F28BA6] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#F28BA6]" />
              </span>
              FOR SECURITY PROFESSIONALS
            </p>

            <h1 className="mt-7 [word-break:auto-phrase]">
              <span className="block overflow-hidden pb-2">
                <span className="block animate-line-up text-[clamp(1.25rem,4.6vw,1.9rem)] font-bold leading-[1.5] tracking-[0.04em] text-white/90 [animation-delay:0.15s]">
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
                  <span className="block animate-gradient-pan bg-[linear-gradient(100deg,#FFFFFF_0%,#FFD3DE_20%,#F28BA6_45%,#D2486F_65%,#FFD3DE_85%,#FFFFFF_100%)] bg-[length:220%_auto] bg-clip-text pb-1 text-[clamp(2.2rem,8.4vw,4rem)] lg:whitespace-nowrap font-black leading-[1.2] tracking-[0.01em] text-transparent">
                    案件紹介
                    <br className="sm:hidden" />
                    エージェント
                  </span>
                </span>
              </span>
            </h1>

            <p className="mx-auto mt-7 max-w-xl animate-fade-up text-[clamp(0.95rem,1.6vw,1.075rem)] font-medium leading-[2] text-white/70 [animation-delay:0.6s] lg:mx-0">
              <span className="font-bold text-white">エンジニアからコンサルタントまで。</span>
              <br />
              1時間のスポット相談から、
              <br className="sm:hidden" />
              長期の高単価案件まで。
              <br />
              案件探しから単価交渉まで
              <br className="sm:hidden" />
              一気通貫でサポートし、
              <br />
              <span className="font-bold text-[#F7A9BD]">働き方はあなたに合わせます。</span>
            </p>

            <ul className="mt-9 flex flex-wrap justify-center gap-2 lg:justify-start">
              <Tag icon="code" delay={850}>エンジニア</Tag>
              <Tag icon="briefcase" delay={950}>コンサルタント</Tag>
              <Tag icon="clock" delay={1050}>1時間のスポット相談</Tag>
              <Tag icon="yen" delay={1150}>長期の高単価案件</Tag>
            </ul>
          </div>

          {/* ---- 登録フォーム ---- */}
          <div className="relative mx-auto w-full max-w-[25rem] animate-fade-up [animation-delay:0.45s]">
            {/* 「登録無料」のステッカー */}
            <div
              aria-hidden="true"
              className="absolute -right-3 -top-6 z-20 grid h-[4.5rem] w-[4.5rem] animate-sticker place-items-center rounded-full bg-[conic-gradient(from_90deg,#F28BA6,#E0577D,#A83B57,#F28BA6)] text-center text-[12px] font-black leading-tight text-white shadow-[0_12px_28px_-10px_rgba(224,87,125,0.9)] ring-4 ring-white md:-right-6"
            >
              登録
              <br />
              無料
            </div>
            <FloatBadge icon="handshake" className="-left-44 top-24">
              単価交渉もおまかせ
            </FloatBadge>
            <FloatBadge icon="spark" className="-bottom-5 -right-12 [animation-delay:-1.5s]">
              働き方はあなたに合わせて
            </FloatBadge>

            {/* 光るグラデーションの枠 */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 -z-10 bg-[radial-gradient(closest-side,rgba(224,87,125,0.45),transparent)] blur-2xl"
            />
            <div className="bg-[linear-gradient(150deg,rgba(255,255,255,0.7),rgba(242,139,166,0.7)_40%,rgba(255,255,255,0.08)_75%,rgba(242,139,166,0.5))] p-px shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]">
              <div id={FORM_ID} className="relative scroll-mt-24 bg-white p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <p className={`${MONO} text-[10px] tracking-[0.2em] text-brand-400`}>REGISTER</p>
                  <p className="inline-flex items-center gap-1 bg-brand-50 px-2.5 py-1 text-[11px] font-bold text-brand-500">
                    <Icon name="spark" className="h-3 w-3" />
                    3項目だけ
                  </p>
                </div>
                <h2 className="mt-3 text-[1.35rem] font-black leading-snug text-ink">まずは無料で登録</h2>
                <p className="mt-1 text-[13px] text-ink/60">あなたに合う案件をご紹介します</p>
                <div className="mt-6">
                  <TalentRegisterForm privacyHref={localePath("/privacy", locale)} />
                </div>
              </div>
            </div>
          </div>
        </Container>
        <AreaTicker />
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

          <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:mt-10 md:grid-cols-2 md:gap-6">
            {[
              {
                no: "01",
                title: "直接の案件も、パートナーの案件も",
                text: "企業から直接いただく案件に加えて、提携パートナーの案件もまとめて扱っています。",
              },
              {
                no: "02",
                title: "面倒なやり取りは、すべて当社が窓口",
                text: "案件探し、条件・単価の交渉、契約、請求のやり取りは、すべて当社が窓口になります。あなたは仕事に集中できます。",
              },
            ].map((c) => (
              <Reveal
                key={c.no}
                variant="up"
                className="group relative overflow-hidden bg-white p-6 ring-1 ring-ink/[0.07] transition hover:-translate-y-0.5 hover:shadow-[0_24px_50px_-30px_rgba(122,30,53,0.5)] md:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[linear-gradient(90deg,#F28BA6,#7A1E35)] transition-transform duration-500 group-hover:scale-x-100"
                />
                <span className={`${MONO} text-xs tracking-[0.2em] text-brand-400`}>/{c.no}</span>
                <h3 className="mt-2 text-[17px] font-black leading-snug text-ink [word-break:auto-phrase]">
                  {c.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.9] text-ink/75">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 大きな文字が流れる帯 */}
      <BigMarquee />

      {/* ========== 3. セキュプロの強み ========== */}
      <section
        id="strength"
        className="relative isolate mx-2 scroll-mt-20 overflow-hidden py-20 text-white md:mx-4 md:py-28"
      >
        <Spotlight />
        <DarkBackdrop />
        <Container>
          <Reveal variant="blur" className="text-center">
            <Eyebrow no="03" en="STRENGTH" ja="セキュプロの強み" dark />
            <h2 className="mt-5 text-[clamp(1.6rem,3.6vw,2.5rem)] font-black leading-[1.5]">
              <span className="bg-[linear-gradient(100deg,#FFD3DE,#F28BA6)] bg-clip-text text-transparent">セキュプロ</span>
              の強み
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
                badge: "企業へ提案",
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
                    <article className="group/box relative grid overflow-hidden border border-white/10 bg-[#FBF8F9] text-ink shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)] md:grid-cols-[1fr_1.05fr]">
                      {/* 上のアクセントライン(表示時とホバーで伸びる) */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 z-10 h-1 origin-left scale-x-0 bg-[linear-gradient(90deg,#F28BA6,#A83B57,#7A1E35)] transition-transform duration-1000 group-data-[visible=true]/reveal:scale-x-100"
                      />
                      {/* 文章 */}
                      <div
                        className={`flex flex-col justify-center p-7 sm:p-9 md:p-11 ${i % 2 === 1 ? "md:order-2" : ""}`}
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
                        className={`relative overflow-hidden bg-[#F3EEF0] ${i % 2 === 1 ? "md:order-1" : ""}`}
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

      {/* ========== 4. セキュプロコミュニティ ========== */}
      <section id="community" className="relative isolate scroll-mt-20 py-16 md:py-24">
        <Container>
          <Reveal variant="up">
            <TalentCommunity joinHref={COMMUNITY_JOIN_HREF} />
          </Reveal>
        </Container>
      </section>

      {/* ========== 5. よくある質問 ========== */}
      <section id="faq" className="relative isolate scroll-mt-20 overflow-hidden pb-24 pt-8 md:pb-32 md:pt-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(122,30,53,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(122,30,53,0.05)_1px,transparent_1px)] [background-size:56px_56px] [mask-image:linear-gradient(to_top,black,transparent_80%)]"
        />
        <Container>
          <Reveal variant="blur" className="text-center">
            <Eyebrow no="05" en="FAQ" />
            <h2 className="mt-5 text-[clamp(1.6rem,3.6vw,2.5rem)] font-black leading-[1.5]">
              よくある<span className="text-brand-500">質問</span>
            </h2>
          </Reveal>
          <Reveal variant="up" className="mt-10 md:mt-14">
            <TalentFaq />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
