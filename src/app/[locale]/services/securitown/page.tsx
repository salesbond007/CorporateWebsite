import type { Metadata } from "next";
import Script from "next/script";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { SecuritownHeader } from "@/components/securitown/SecuritownHeader";
import { JoinButton } from "@/components/securitown/JoinButton";
import { ReachTracker } from "@/components/securitown/ReachTracker";
import { TownDiagram } from "@/components/securitown/TownDiagram";
import Image from "next/image";
import { HeroSlides } from "@/components/securitown/HeroSlides";
import { EventRows, ParticipantsChart, WhoIcon } from "@/components/securitown/Graphics";
import { ExternalIcon } from "@/components/services/LpFooter";
import { securitown as t } from "@/lib/securitown";
import { pageMetadata } from "@/lib/seo";
import { localePath } from "@/i18n/path";
import { isLocale } from "@/i18n/config";

const PATH = "/services/securitown";
/** GA4の測定ID(例: G-XXXXXXXXXX)。Vercelの環境変数に設定すると計測が始まる */
const GA_ID = process.env.NEXT_PUBLIC_SECURITOWN_GA_ID;

export function generateMetadata({
  params,
}: {
  params: { locale: string };
}): Metadata {
  if (!isLocale(params.locale)) return {};
  return pageMetadata({
    siteName: "SecuriTown",
    title: "SecuriTown｜セキュリティに関わる人と企業が集まるコミュニティ",
    description:
      "SecuriTownは、学生から第一人者までのセキュリティ人材、セキュリティ企業、そしてセキュリティの課題を持つ企業が集まるコミュニティです。交流会、企業向けカンファレンス、ソリューションの紹介、最新情報の共有を通じて、日本のセキュリティレベルを上げるために人と企業と情報をつなぎます。",
    path: PATH,
    locale: params.locale,
  });
}

const navItems = [
  { href: "#about", label: "SecuriTownとは" },
  { href: "#events", label: "コミュニティ活動例" },
  { href: "#members", label: "参加者/参加企業" },
  { href: "#faq", label: "よくある質問" },
];

/** セクション見出し: 英字の小見出し + 日本語の見出し */
function Heading({ en, children, tone = "light" }: { en: string; children: React.ReactNode; tone?: "light" | "dark" }) {
  return (
    <Reveal variant="up">
      <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] ${tone === "dark" ? "text-white/60" : "text-brand-500"}`}>
        <span aria-hidden="true" className={`h-px w-8 ${tone === "dark" ? "bg-white/40" : "bg-brand-500"}`} />
        {en}
      </p>
      <h2 className={`mt-4 [word-break:auto-phrase] text-[clamp(1.6rem,3.6vw,2.5rem)] font-black leading-[1.45] tracking-[0.04em] ${tone === "dark" ? "text-white" : "text-ink"}`}>
        {children}
      </h2>
    </Reveal>
  );
}

export default function SecuritownPage({
  params,
}: {
  params: { locale: string };
}) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;

  return (
    <div id="top" className="bg-white text-ink">
      {GA_ID ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="securitown-ga" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}');`}
          </Script>
        </>
      ) : null}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: t.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />

      <SecuritownHeader items={navItems} />

      {/* ① ファーストビュー(ぼかした写真が2秒ごとに切り替わる) */}
      <section className="relative isolate flex min-h-[36rem] items-center overflow-hidden border-b border-ink/10 md:min-h-[42rem]">
        <HeroSlides />
        <Container className="py-16 md:py-24">
          <Reveal variant="up">
            <p className="flex items-center gap-3 text-sm font-bold tracking-[0.12em] text-brand-500">
              <span aria-hidden="true" className="h-px w-8 bg-brand-500" />
              セキュリティコミュニティ
            </p>
            <p className="mt-5 flex items-center gap-3 text-[clamp(3rem,10vw,7.5rem)] font-black leading-none tracking-[-0.01em] text-ink md:gap-5">
              <Image src="/logo-square.png" alt="" width={160} height={160} priority className="h-[0.9em] w-[0.9em] shrink-0" />
              <span>
                Securi<span className="text-brand-500">Town</span>
              </span>
            </p>
            <h1 className="mt-8 [word-break:auto-phrase] text-[clamp(1.4rem,3.4vw,2.6rem)] font-black leading-[1.5] tracking-[0.02em]">
              <span className="block">{t.hero.catch[0]}</span>
              <span className="block text-brand-500">{t.hero.catch[1]}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-[clamp(1rem,1.6vw,1.15rem)] font-bold leading-[2] text-ink/80">{t.hero.sub}</p>
          </Reveal>
          <Reveal variant="up" delay={150} className="mt-10">
            <JoinButton position="hero" />
          </Reveal>
        </Container>
      </section>

      {/* ② SecuriTownとは */}
      <section id="about" className="scroll-mt-20 py-20 md:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-20">
          <div>
            <Heading en="About">SecuriTownとは</Heading>
            <Reveal variant="up" delay={100} className="mt-8 space-y-4 text-[clamp(1rem,1.5vw,1.1rem)] font-bold leading-[2.1] text-ink/80">
              {t.about.lines.map((l) => (
                <p key={l}>
                  {l.split(/【|】/).map((part, k) =>
                    k % 2 === 1 ? (
                      <span key={k} className="text-brand-500">{part}</span>
                    ) : (
                      part
                    ),
                  )}
                </p>
              ))}
            </Reveal>
            <Reveal variant="up" delay={200} className="mt-10 border-l-4 border-brand-500 pl-6">
              <p className="text-[15px] leading-[2] text-ink/70">{t.about.statementBody}</p>
            </Reveal>
          </div>
          <Reveal variant="fade" delay={150} className="mx-auto w-full max-w-[30rem]">
            <TownDiagram className="h-auto w-full" />
          </Reveal>
        </Container>
      </section>

      {/* ミッション・ビジョン(縦に並べる) */}
      <section aria-label="ミッションとビジョン" className="bg-[#F7F7F7] py-20 md:py-28">
        <Container className="max-w-5xl">
          {[
            { en: "Mission", ja: "ミッション", text: t.about.mission, big: true },
            { en: "Vision", ja: "ビジョン", text: t.about.vision, big: false },
          ].map((m, i) => (
            <Reveal
              key={m.en}
              variant="up"
              delay={i * 150}
              className={`grid gap-4 py-10 md:grid-cols-[13rem_minmax(0,1fr)] md:gap-10 md:py-14 ${i === 0 ? "" : "border-t border-ink/10"}`}
            >
              <div>
                <p className="text-[clamp(2.2rem,4.5vw,3.2rem)] font-black leading-none tracking-[-0.01em] text-brand-500">
                  {m.en}
                  <span className="text-ink/20">.</span>
                </p>
                <p className="mt-3 flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-ink/55">
                  <span
                    aria-hidden="true"
                    className="h-px w-8 origin-left scale-x-0 bg-brand-500 transition-transform delay-300 duration-700 ease-expo group-data-[visible=true]/reveal:scale-x-100"
                  />
                  {m.ja}
                </p>
              </div>
              <p
                className={`[word-break:auto-phrase] font-black leading-[1.6] tracking-[0.02em] text-ink md:pt-1 ${
                  m.big ? "text-[clamp(1.6rem,3.2vw,2.4rem)]" : "text-[clamp(1.25rem,2.4vw,1.75rem)]"
                }`}
              >
                {m.text}
              </p>
            </Reveal>
          ))}
        </Container>
      </section>

      {/* ③ コミュニティ活動例 */}
      <section id="events" className="scroll-mt-20 overflow-x-clip py-20 md:py-28">
        <Container>
          <Heading en="Activities">コミュニティ活動例</Heading>
          <div className="mt-14 md:mt-16">
            <EventRows events={t.events} />
          </div>
        </Container>
      </section>

      {/* ④ 参加者/参加企業 */}
      <section id="members" className="scroll-mt-20 border-t border-ink/10 py-20 md:py-28">
        <Container>
          <Heading en="Members">参加者/参加企業</Heading>
          <div className="mt-12">
            <ParticipantsChart people={t.people} organizations={t.organizations} />
          </div>
        </Container>
      </section>

      {/* コミュニティ参加者(一部抜粋) */}
      <section id="voices" className="scroll-mt-20 bg-[#F7F7F7] py-20 md:py-28">
        <Container>
          <Heading en="Community Members">
            コミュニティ参加者<span className="text-[0.6em] text-ink/55">（一部抜粋）</span>
          </Heading>
          <ul className="-mx-5 mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4 [&::-webkit-scrollbar]:hidden">
            {t.featuredMembers.map((m, i) => (
              <li key={m.name} className="w-[78%] shrink-0 snap-start sm:w-auto">
                <Reveal variant="up" delay={(i % 4) * 120} className="flex h-full flex-col bg-white">
                  <div className="relative aspect-square overflow-hidden bg-[#EDEDED]">
                    <Image
                      src={m.photo}
                      alt={m.name}
                      fill
                      sizes="(max-width: 640px) 78vw, (max-width: 1024px) 45vw, 300px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xl font-black tracking-[0.06em]">{m.name}</p>
                    {m.title ? (
                      <p className="mt-2 border-l-2 border-brand-500 pl-3 text-xs font-bold leading-relaxed text-brand-500">{m.title}</p>
                    ) : null}
                    <ul className="mt-4 space-y-2 border-t border-ink/10 pt-4">
                      {m.career.map((c) => (
                        <li key={c} className="flex gap-2 text-[13px] leading-[1.8] text-ink/70">
                          <span aria-hidden="true" className="mt-[0.7em] h-1 w-1 shrink-0 rounded-full bg-brand-500" />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* ⑤ 参加するメリット */}
      <section id="benefits" className="scroll-mt-20 py-20 md:py-28">
        <Container>
          <Heading en="Benefits">参加するメリット</Heading>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {t.benefits.map((b, i) => (
              <Reveal key={b.who} variant="up" delay={i * 100} className="flex flex-col border border-ink/10 bg-white">
                <p className="flex items-center gap-3 bg-ink px-7 py-4 text-lg font-black tracking-[0.06em] text-white"><WhoIcon who={b.who} className="h-7 w-7 text-white" />{b.who}</p>
                <ul className="flex-1 space-y-4 p-7">
                  {b.items.map((it) => (
                    <li key={it} className="flex gap-3 text-[15px] font-bold leading-[1.8]">
                      <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-1.5 h-4 w-4 shrink-0 text-brand-500">
                        <path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" />
                      </svg>
                      {it}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ⑥ 次回のイベント */}
      <section id="event" className="scroll-mt-20 py-20 md:py-28">
        <Container>
          <Heading en="Next Event">次回のイベント</Heading>
          <Reveal variant="up" delay={100} className="mt-12 grid items-center gap-8 border-y-2 border-ink py-10 md:grid-cols-[minmax(0,1fr)_auto] md:py-12">
            <div className="flex items-center gap-6 md:gap-8">
              <div aria-hidden="true" className="w-20 shrink-0 border-2 border-ink text-center md:w-24">
                <p className="bg-brand-500 py-1 text-[11px] font-black tracking-[0.2em] text-white">NEXT</p>
                <p className="py-3 text-2xl font-black text-ink/80 md:text-3xl">?</p>
              </div>
              <div>
              <p className="text-[clamp(1.3rem,2.6vw,1.8rem)] font-black tracking-[0.04em]">{t.nextEvent.title}</p>
              <p className="mt-3 inline-flex items-center gap-3 text-[15px] font-bold text-ink/70">
                <span className="bg-brand-500 px-2.5 py-1 text-xs tracking-[0.1em] text-white">日程</span>
                {t.nextEvent.date}
              </p>
              </div>
            </div>
            <JoinButton position="event" />
          </Reveal>
        </Container>
      </section>

      {/* ⑦ 相談役・パートナー(掲載許可が取れるまで表示しない) */}
      {t.advisors.length > 0 ? (
        <section id="advisors" className="scroll-mt-20 bg-[#F7F7F7] py-20 md:py-28">
          <Container>
            <Heading en="Advisors & Partners">相談役・パートナー</Heading>
            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.advisors.map((a) => (
                <li key={a.name} className="bg-white p-6">
                  <p className="text-xs font-bold text-brand-500">{a.role}</p>
                  <p className="mt-2 text-lg font-black">{a.name}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      {/* ⑨ よくある質問 */}
      <section id="faq" className="scroll-mt-20 py-20 md:py-28">
        <Container>
          <Heading en="FAQ">よくある質問</Heading>
          <div className="mt-12 max-w-3xl divide-y divide-ink/10 border-y border-ink/10">
            {t.faq.map((f) => (
              <details key={f.q} className="group [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center gap-4 py-6">
                  <span aria-hidden="true" className="text-lg font-black text-brand-500">Q</span>
                  <span className="flex-1 font-black leading-snug md:text-lg">{f.q}</span>
                  <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ink/15 transition-transform group-open:rotate-45">
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                      <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" />
                    </svg>
                  </span>
                </summary>
                <div className="flex gap-4 pb-7">
                  <span aria-hidden="true" className="text-lg font-black text-ink/35">A</span>
                  <p className="flex-1 text-[15px] leading-[2] text-ink/75">{f.a}</p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* ⑩ 最後の呼びかけ */}
      <section id="join" className="relative isolate overflow-hidden py-24 md:py-32">
        {/* アイキャッチと同じ写真(ぼかし済み)を1枚だけ */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image src="/photos/securitown/hero-1.webp" alt="" fill sizes="100vw" className="scale-105 object-cover" />
          <div className="absolute inset-0 bg-white/60" />
        </div>
        <Container className="flex flex-col items-start gap-10 md:flex-row md:items-center md:justify-between">
          <Reveal variant="up">
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.28em] text-brand-500">
              <span aria-hidden="true" className="h-px w-8 bg-brand-500" />
              JOIN SECURITOWN
            </p>
            <p className="mt-4 [word-break:auto-phrase] text-[clamp(1.5rem,3.4vw,2.3rem)] font-black leading-[1.55] tracking-[0.04em] text-ink">{t.closing}</p>
          </Reveal>
          <JoinButton position="closing" size="lg" />
        </Container>
      </section>
      <ReachTracker targetId="join" event="securitown_reach_closing" />

      <footer className="border-t border-ink/10 bg-white">
        <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="flex items-center gap-2.5 text-lg font-black">
            <Image src="/logo-square.png" alt="" width={64} height={64} className="h-8 w-8" />
            <span>
              Securi<span className="text-brand-500">Town</span>
            </span>
          </a>
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold">
            <li>
              <a href={localePath("/privacy", locale)} {...external} className="inline-flex items-center gap-1.5 hover:text-brand-500">
                プライバシーポリシー
                <ExternalIcon />
                <span className="sr-only">(新しいタブで開く)</span>
              </a>
            </li>
            <li>
              <a href={localePath("/contact", locale)} {...external} className="inline-flex items-center gap-1.5 hover:text-brand-500">
                お問い合わせ
                <ExternalIcon />
                <span className="sr-only">(新しいタブで開く)</span>
              </a>
            </li>
          </ul>
        </Container>
        <Container>
          <p className="border-t border-ink/10 py-6 text-xs tracking-[0.04em] text-ink/50">© {new Date().getFullYear()} SecuriTown</p>
        </Container>
      </footer>
    </div>
  );
}
