import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";

/*
 * トップページ「About us / 私たちについて」。図は使わず、文章だけで伝える。
 */

const roles = [
  { verb: "つなぐ", text: "ウェビナーと新規開拓支援で、企業と企業の出会いをつくる" },
  { verb: "集める", text: "セキュリティのプロが学び合い、交流するコミュニティを運営する" },
  { verb: "つくる", text: "企業の守りを支える、セキュリティソリューションを開発する" },
];

export function AboutSection({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="relative isolate scroll-mt-20 overflow-hidden bg-[#F7F7F7] py-24 md:py-36">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div>
            <SectionTitle en="About us" ja="私たちについて" />
          </div>

          <div>
            <Reveal variant="none">
              <span
                aria-hidden="true"
                className="block h-[2px] w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-[1400ms] ease-expo group-data-[visible=true]/reveal:scale-x-100"
              />
            </Reveal>

            <Reveal variant="up" delay={150}>
              <p className="mt-10 text-[clamp(1.1rem,1.9vw,1.4rem)] font-bold leading-[2] tracking-[0.04em] text-ink">
                セールスボンドは、「AI時代のセキュリティに、取り残される会社をなくす」を使命に、企業とセキュリティのプロをつなぐハブです。
              </p>
            </Reveal>

            <dl className="mt-10 space-y-5">
              {roles.map((r, i) => (
                <Reveal key={r.verb} variant="up" delay={250 + i * 120}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:gap-6">
                    <dt className="w-20 shrink-0 text-base font-black tracking-[0.1em] text-brand-500">{r.verb}</dt>
                    <dd className="text-[15px] leading-[2] tracking-[0.04em] text-ink/75 md:text-base">{r.text}</dd>
                  </div>
                </Reveal>
              ))}
            </dl>

            <Reveal variant="up" delay={200}>
              <p className="mt-10 text-[15px] leading-[2.1] tracking-[0.04em] text-ink/75 md:text-base">
                人・知見・ソリューションをつなぎ、すべての企業が安心してAI時代に挑戦できる社会をつくります。
              </p>
            </Reveal>

            <Reveal variant="up" delay={250}>
              <Link
                href={localePath("/company", locale)}
                className="group mt-12 inline-flex h-16 w-full items-center justify-center gap-5 bg-ink px-10 text-base font-bold tracking-[0.1em] text-white transition-colors hover:bg-brand-500 sm:w-auto"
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
