import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";

/*
 * トップページ「About us / 私たちについて」。文章を段落ごとに区切り、要の一文だけを強く見せる。
 */

const people = ["買ってくれる人。", "一緒に売ってくれる人。", "面白がって、誰かに話してくれる人。"];
const questions = [
  "誰と誰をつなげば、新しい仕事が生まれるのか。",
  "どんな場なら、初対面の二人が本音で話せるのか。",
  "その後も続く関係に、どう育てていくのか。",
];

const body = "text-base leading-[2.1] tracking-[0.04em] text-ink/75 md:text-[1.0625rem]";

export function AboutSection({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="relative isolate scroll-mt-20 overflow-hidden bg-[#F7F7F7] py-24 md:py-36">
      <Container>
        <SectionTitle en="About us" ja="私たちについて" />

        <Reveal variant="up" delay={100}>
          <h2 className="mt-12 text-[clamp(1.75rem,4.4vw,3.25rem)] font-black leading-[1.5] tracking-[0.03em] text-ink [word-break:auto-phrase] md:mt-16">
            ビジネスは、
            <br />
            <span className="text-brand-500">巻き込んだ人の数</span>だけ大きくなる。
          </h2>
        </Reveal>
        <Reveal variant="none">
          <span
            aria-hidden="true"
            className="mt-10 block h-[2px] w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-[1400ms] ease-expo group-data-[visible=true]/reveal:scale-x-100 md:mt-14"
          />
        </Reveal>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-2 lg:gap-20">
          {/* 前半: 人が巻き込まれるとき */}
          <div className="space-y-8">
            <Reveal variant="up">
              <p className={body}>どんなに優れた商品も、一人では広がりません。</p>
            </Reveal>
            <Reveal variant="up" delay={100}>
              <ul className="space-y-3 border-l-2 border-brand-500 pl-6">
                {people.map((t) => (
                  <li key={t} className="text-lg font-bold leading-[1.8] tracking-[0.04em] text-ink md:text-xl">
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal variant="up" delay={150}>
              <p className={body}>事業が大きくなるとき、そこには必ず、巻き込まれた人たちがいます。</p>
            </Reveal>
            <Reveal variant="up" delay={200}>
              <p className={body}>では、人はどんなときに巻き込まれるのか。</p>
              <p className="mt-3 text-xl font-black leading-[1.8] tracking-[0.04em] text-ink [word-break:auto-phrase] md:text-2xl">
                売り込まれたときではなく、
                <span className="shadow-[inset_0_-0.45em_0_rgba(122,30,53,0.18)]">心が動いたとき</span>です。
              </p>
            </Reveal>
          </div>

          {/* 後半: だから企画にこだわる */}
          <div className="space-y-8">
            <Reveal variant="up">
              <p className="text-xl font-black leading-[1.8] tracking-[0.04em] text-ink md:text-2xl">
                だから私たちは、<span className="text-brand-500">企画</span>にこだわります。
              </p>
            </Reveal>
            <ol className="border-t border-ink/10">
              {questions.map((q, i) => (
                <li key={q} className="border-b border-ink/10">
                  <Reveal variant="up" delay={100 + i * 100} className="flex gap-5 py-5">
                    <span className="shrink-0 pt-0.5 text-sm font-black tabular-nums tracking-[0.1em] text-brand-500">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-base font-bold leading-[1.9] tracking-[0.04em] text-ink md:text-[1.0625rem]">{q}</span>
                  </Reveal>
                </li>
              ))}
            </ol>
            <Reveal variant="up" delay={150}>
              <p className={body}>
                人と人をつなぐ。企業と人をつなぐ。
                <br />
                そのつながりを、事業が広がる力に変える。
              </p>
            </Reveal>
            <Reveal variant="up" delay={200}>
              <p className="text-xl font-black leading-[1.8] tracking-[0.04em] text-ink md:text-2xl">
                それが、<span className="text-brand-500">セールスボンドの企画</span>です。
              </p>
            </Reveal>

            <Reveal variant="up" delay={250}>
              <Link
                href={localePath("/company", locale)}
                className="group mt-4 inline-flex h-16 w-full items-center justify-center gap-5 bg-ink px-10 text-base font-bold tracking-[0.1em] text-white transition-colors hover:bg-brand-500 sm:w-auto"
              >
                会社概要はこちら
                <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-full bg-white text-ink">
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4">
                    <path d="M6 3l5 5-5 5" />
                  </svg>
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
