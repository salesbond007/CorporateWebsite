import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SecuproMark } from "@/components/services/SecuproMark";
import { TalentFlowDiagram } from "@/components/services/TalentFlowDiagram";
import { TalentCommunity } from "@/components/services/TalentCommunity";
import {
  VisualCreate,
  VisualDefense,
  VisualSideJob,
} from "@/components/services/TalentStrengthVisuals";
import { TalentRegisterForm } from "@/components/contact/TalentRegisterForm";
import { pageMetadata } from "@/lib/seo";
import { localePath } from "@/i18n/path";
import { isLocale } from "@/i18n/config";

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
          <rect x="3.5" y="7" width="17" height="12" rx="2.5" />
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

/** 背景の飾り: やわらかいワインレッドのぼかし + ドット + 鍵モチーフの線画 */
function HeroBackdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#FFFFFF_0%,#FBF1F3_45%,#F6E2E7_100%)]" />
      {/* ぼかした色のかたまり */}
      <div className="absolute -left-24 -top-24 h-[26rem] w-[26rem] animate-blob rounded-full bg-[#F3CDD6] opacity-60 blur-3xl" />
      <div className="absolute -right-20 top-1/3 h-[30rem] w-[30rem] animate-blob rounded-full bg-[#E4A0B0] opacity-40 blur-3xl [animation-delay:-6s]" />
      <div className="absolute bottom-[-8rem] left-1/3 h-[20rem] w-[20rem] animate-blob rounded-full bg-[#FBEAEE] opacity-80 blur-3xl [animation-delay:-12s]" />
      {/* ドットグリッド */}
      <div className="absolute inset-0 bg-[radial-gradient(#7A1E35_1px,transparent_1px)] opacity-[0.07] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_30%_40%,black_20%,transparent_70%)]" />
      {/* 大きな円のライン(盾・鍵をイメージした控えめな線画) */}
      <svg
        viewBox="0 0 600 600"
        className="absolute -right-40 -top-32 hidden h-[44rem] w-[44rem] animate-spin-slow text-brand-300/40 lg:block"
      >
        <circle cx="300" cy="300" r="290" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="2 10" />
        <circle cx="300" cy="300" r="220" fill="none" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}

/** 「エンジニア」「コンサルタント」などの丸いタグ */
function Tag({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full border border-brand-100 bg-white/80 py-1.5 pl-1.5 pr-3.5 text-[13px] font-bold text-ink/80 shadow-[0_4px_14px_-8px_rgba(122,30,53,0.35)] backdrop-blur">
      <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-50 text-brand-500">
        <Icon name={icon} className="h-3.5 w-3.5" />
      </span>
      {children}
    </li>
  );
}

/** フォームの横にふわっと浮かぶ吹き出し(PCのみ) */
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
    <div
      aria-hidden="true"
      className={`absolute z-10 hidden animate-float-y items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 text-[13px] font-bold text-ink shadow-[0_16px_40px_-18px_rgba(122,30,53,0.55)] ring-1 ring-brand-100 xl:flex ${className ?? ""}`}
    >
      <span className="grid h-7 w-7 place-items-center rounded-full bg-[linear-gradient(135deg,#A83B57,#7A1E35)] text-white">
        <Icon name={icon} className="h-4 w-4" />
      </span>
      {children}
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
    <div className="bg-white font-sans text-ink">
      {/* ========== LPヘッダー ========== */}
      <header className="sticky top-0 z-40 border-b border-brand-100/60 bg-white/85 backdrop-blur-md">
        <Container className="flex h-14 items-center gap-3 md:h-16">
          <a href="#top" className="flex shrink-0 items-center gap-2.5">
            <SecuproMark className="h-9 w-9 md:h-10 md:w-10" />
            <span className="leading-tight">
              <span className="block whitespace-nowrap text-base font-black text-ink md:text-lg">
                セキュプロ
              </span>
              <span className="hidden text-[10px] font-bold text-ink/55 sm:block">
                セキュリティ人材の案件紹介エージェント
              </span>
            </span>
          </a>
          <nav aria-label="ページ内目次" className="ml-6 hidden md:block">
            <ul className="flex items-center gap-1">
              {[
                { href: "#top", label: "トップ" },
                { href: "#structure", label: "案件が集まる仕組み" },
                { href: "#strength", label: "セキュプロの強み" },
                { href: "#community", label: "コミュニティ" },
              ].map((n) => (
                <li key={n.href}>
                  <a
                    href={n.href}
                    className="rounded-full px-3.5 py-2 text-sm font-bold text-ink/70 transition hover:bg-brand-50 hover:text-brand-500"
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={`#${FORM_ID}`}
            className="group ml-auto inline-flex h-10 items-center gap-1.5 rounded-full bg-brand-500 px-5 text-sm font-bold text-white shadow-[0_10px_24px_-12px_rgba(122,30,53,0.8)] transition hover:bg-brand-600"
          >
            無料で登録する
            <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </a>
        </Container>
      </header>

      {/* ========== 1. ファーストビュー ========== */}
      <section id="top" className="relative isolate overflow-hidden">
        <HeroBackdrop />
        <Container className="grid items-center gap-10 pb-16 pt-10 md:pb-24 md:pt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-14 xl:gap-20">
          {/* ---- コピー ---- */}
          <div className="min-w-0 text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-brand-500 ring-1 ring-brand-100 backdrop-blur">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-300 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
              </span>
              FOR SECURITY PROFESSIONALS
            </p>

            <h1 className="mt-6 [word-break:auto-phrase]">
              <span className="block text-[clamp(1.25rem,4.6vw,1.9rem)] font-bold leading-[1.5] tracking-[0.04em] text-ink/85">
                <span className="relative inline-block">
                  <span className="relative z-10">セキュリティ人材</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[0.12em] -z-0 h-[0.42em] origin-left animate-grow-x rounded-full bg-brand-100 [animation-delay:0.3s]"
                  />
                </span>
                に特化した
              </span>
              <span className="mt-1 block bg-[linear-gradient(120deg,#A83B57_0%,#7A1E35_50%,#4A1020_100%)] bg-clip-text text-[clamp(2.1rem,8.2vw,3.9rem)] font-black leading-[1.25] tracking-[0.02em] text-transparent">
                案件紹介
                <br className="sm:hidden" />
                エージェント
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-[clamp(0.95rem,1.6vw,1.075rem)] font-medium leading-[2] text-ink/80 lg:mx-0">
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

            <ul className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              <Tag icon="code">エンジニア</Tag>
              <Tag icon="briefcase">コンサルタント</Tag>
              <Tag icon="clock">1時間のスポット相談</Tag>
              <Tag icon="yen">長期の高単価案件</Tag>
            </ul>
          </div>

          {/* ---- 登録フォーム ---- */}
          <div className="relative mx-auto w-full max-w-[25rem]">
            <FloatBadge icon="handshake" className="-left-24 top-16">
              単価交渉もおまかせ
            </FloatBadge>
            <FloatBadge icon="spark" className="-bottom-5 -right-12 [animation-delay:-1.5s]">
              働き方はあなたに合わせて
            </FloatBadge>

            <div
              id={FORM_ID}
              className="relative scroll-mt-24 rounded-[1.75rem] bg-white/95 p-6 shadow-[0_30px_70px_-30px_rgba(122,30,53,0.45)] ring-1 ring-brand-100 backdrop-blur md:p-8"
            >
              {/* 上のアクセントライン */}
              <div
                aria-hidden="true"
                className="absolute inset-x-8 top-0 h-1 rounded-b-full bg-[linear-gradient(90deg,#E4A0B0,#A83B57,#7A1E35)]"
              />
              <div className="text-center">
                <p className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold text-brand-500">
                  <Icon name="spark" className="h-3.5 w-3.5" />
                  3項目だけ、かんたん登録
                </p>
                <h2 className="mt-3 text-xl font-black leading-snug text-ink">
                  まずは無料で登録
                </h2>
                <p className="mt-1.5 text-[13px] text-ink/60">
                  あなたに合う案件をご紹介します
                </p>
              </div>
              <div className="mt-6">
                <TalentRegisterForm privacyHref={localePath("/privacy", locale)} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ========== 2. 案件が集まる仕組み ========== */}
      <section
        id="structure"
        className="relative isolate scroll-mt-20 overflow-hidden bg-[linear-gradient(180deg,#FFFFFF_0%,#FBF4F6_100%)] py-20 md:py-28"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-6 -z-10 select-none text-[clamp(4rem,12vw,9rem)] font-black leading-none tracking-tight text-brand-50"
        >
          Structure
        </span>
        <Container>
          <Reveal variant="up" className="text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-brand-400">
              <span className="h-px w-6 bg-brand-300" aria-hidden="true" />
              案件が集まる仕組み
              <span className="h-px w-6 bg-brand-300" aria-hidden="true" />
            </p>
            <h2 className="mt-4 text-[clamp(1.45rem,3.4vw,2.35rem)] font-black leading-[1.55] [word-break:auto-phrase]">
              あなたの<span className="text-brand-500">スキル</span>と
              <span className="text-brand-500">働き方</span>に合う
              <br />
              セキュリティ案件をご紹介
            </h2>
          </Reveal>

          <Reveal variant="up" className="mt-10 md:mt-14">
            <TalentFlowDiagram />
          </Reveal>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:mt-12 md:grid-cols-2 md:gap-6">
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
                className="relative rounded-3xl bg-white p-6 ring-1 ring-brand-100 md:p-7"
              >
                <span className="absolute right-6 top-5 text-3xl font-black text-brand-100" aria-hidden="true">
                  {c.no}
                </span>
                <h3 className="pr-12 text-[17px] font-black leading-snug text-ink [word-break:auto-phrase]">
                  {c.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.9] text-ink/75">{c.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ========== 3. セキュプロの強み ========== */}
      <section
        id="strength"
        className="relative isolate scroll-mt-20 overflow-hidden bg-white py-20 md:py-28"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-4 top-6 -z-10 select-none text-[clamp(4rem,12vw,9rem)] font-black leading-none tracking-tight text-brand-50"
        >
          Strength
        </span>
        <Container>
          <Reveal variant="up" className="text-center">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-brand-400">
              <span className="h-px w-6 bg-brand-300" aria-hidden="true" />
              STRENGTH
              <span className="h-px w-6 bg-brand-300" aria-hidden="true" />
            </p>
            <h2 className="mt-4 text-[clamp(1.6rem,3.6vw,2.5rem)] font-black leading-[1.5]">
              <span className="text-brand-500">セキュプロ</span>の強み
            </h2>
          </Reveal>

          <ol className="mx-auto mt-12 max-w-5xl space-y-16 md:mt-16 md:space-y-24">
            {[
              {
                no: "01",
                title: (
                  <>
                    あなたの経歴から、
                    <br />
                    <span className="text-brand-500">案件をつくりにいく</span>
                  </>
                ),
                text: "届いた案件を待つだけではありません。あなたの経歴やスキルをもとに、当社から企業へ提案して案件を生み出します。1人1人の強みに向き合い、活躍できる場をつくります。",
                visual: <VisualCreate />,
              },
              {
                no: "02",
                title: (
                  <>
                    セキュリティ専門だから、
                    <br />
                    <span className="text-brand-500">ほかでは出会えない案件</span>がある
                  </>
                ),
                text: "規程づくり、監査、取引先チェックシート対応など、一般的なIT案件サイトでは少ない「守りの実務」の案件も扱っています。",
                visual: <VisualDefense />,
              },
              {
                no: "03",
                title: (
                  <>
                    <span className="text-brand-500">本業があっても</span>
                    <br />
                    受けられる
                  </>
                ),
                text: "1時間のスポット相談、月20時間から受けられる案件もあります。会社員の副業でも始められます。",
                visual: <VisualSideJob />,
              },
            ].map((item, i) => (
              <li key={item.no}>
                <Reveal
                  variant="up"
                  className="grid items-center gap-8 md:grid-cols-2 md:gap-12 lg:gap-16"
                >
                  <div className={i % 2 === 1 ? "md:order-2" : undefined}>
                    <p className="flex items-center gap-3">
                      <span className="bg-[linear-gradient(135deg,#E4A0B0,#7A1E35)] bg-clip-text text-5xl font-black leading-none text-transparent md:text-6xl">
                        {item.no}
                      </span>
                      <span className="rounded-full bg-brand-50 px-3 py-1 text-[11px] font-bold tracking-[0.15em] text-brand-500">
                        POINT
                      </span>
                    </p>
                    <h3 className="mt-5 text-[clamp(1.3rem,2.6vw,1.75rem)] font-black leading-[1.55] [word-break:auto-phrase]">
                      {item.title}
                    </h3>
                    <p className="mt-4 text-[15px] leading-[2] text-ink/75 md:text-base">
                      {item.text}
                    </p>
                  </div>
                  <div className={i % 2 === 1 ? "md:order-1" : undefined}>
                    {item.visual}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ========== 4. セキュプロコミュニティ ========== */}
      <section
        id="community"
        className="relative isolate scroll-mt-20 bg-[linear-gradient(180deg,#FFFFFF_0%,#FBF4F6_100%)] py-16 md:py-24"
      >
        <Container>
          <Reveal variant="up">
            <TalentCommunity joinHref={COMMUNITY_JOIN_HREF} />
          </Reveal>
        </Container>
      </section>
    </div>
  );
}
