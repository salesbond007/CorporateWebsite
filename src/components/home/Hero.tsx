import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { ConnectVisual } from "@/components/home/ConnectVisual";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

/** トップのファーストビュー。左にキャッチコピー、右に「つなぐ」図。背景は白に細いグリッド。 */
export function Hero({ locale, dict }: Props) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-white md:min-h-[calc(100svh-5rem)]">
      {/* 細いグリッド線 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(to_right,#7A1E35_1px,transparent_1px),linear-gradient(to_bottom,#7A1E35_1px,transparent_1px)] [background-size:72px_72px]"
      />

      <Container className="relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
        <div>
          <p className="animate-fade-up text-xs font-bold uppercase tracking-[0.32em] text-brand-500 md:text-sm" style={{ animationDelay: "0.15s" }}>
            {dict.hero.eyebrow}
          </p>
          <h1 className="mt-5 text-[clamp(2.1rem,8.4vw,3.4rem)] font-black leading-[1.3] lg:text-[clamp(3rem,4.2vw,4rem)] tracking-[0.02em] text-ink">
            <span className="line-mask">
              <span className="whitespace-nowrap" style={{ animationDelay: "0.3s" }}>{dict.hero.titleLine1}</span>
            </span>
            <span className="line-mask">
              <span style={{ animationDelay: "0.45s" }}>
                <span className="relative inline-block text-brand-500">
                  {dict.hero.titleHighlight}
                  <span aria-hidden="true" className="absolute -bottom-1 left-0 h-[0.12em] w-full bg-brand-500/20" />
                </span>
              </span>
            </span>
          </h1>
          <p
            className="mt-7 max-w-xl animate-fade-up text-[clamp(1rem,1.6vw,1.25rem)] font-bold leading-[2] tracking-[0.04em] text-ink/75 [word-break:auto-phrase] md:mt-9"
            style={{ animationDelay: "0.7s" }}
          >
            {dict.hero.lead}
          </p>

          <div className="mt-9 grid gap-3 animate-fade-up sm:flex sm:flex-wrap md:mt-11" style={{ animationDelay: "0.85s" }}>
            <Button href={`${localePath("/", locale)}#services`} size="lg">
              {dict.buttons.viewServices}
            </Button>
            <Button href={localePath("/contact", locale)} size="lg" variant="secondary">
              {dict.buttons.contact}
            </Button>
          </div>
        </div>

        <ConnectVisual className="mx-auto w-full max-w-[420px] lg:max-w-[600px]" />
      </Container>

      {/* 縦書きのサイドラベル */}
      <p
        aria-hidden="true"
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 text-[11px] font-bold uppercase tracking-[0.4em] text-ink/40 2xl:block"
      >
        Sales Bond Co., Ltd. — Since 2024
      </p>
    </section>
  );
}
