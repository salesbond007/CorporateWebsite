import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

/**
 * 背景に敷く3枚の画像。/public/hero/slide-1.png 〜 slide-3.png を置き換えるだけで
 * 差し替え可能。4秒ごとに永続的にクロスフェードし(hero-crossfade)、
 * 全体はゆっくりズームし続ける(ken-burns)。tailwind.config.ts 参照。
 */
const HERO_SLIDES = [
  "/hero/slide-1.png",
  "/hero/slide-2.png",
  "/hero/slide-3.png",
];

export function Hero({ locale, dict }: Props) {
  return (
    <section className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden bg-white md:min-h-[calc(100svh-5rem)]">
      {/* 背景: 3枚をクロスフェード + ゆっくりズーム */}
      <div className="absolute inset-0 animate-ken-burns" aria-hidden="true">
        {HERO_SLIDES.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt=""
            fill
            priority={i === 0}
            sizes="100vw"
            className="animate-hero-crossfade object-cover"
            style={{ animationDelay: `${i * 4}s` }}
          />
        ))}
      </div>

      {/* 白いモヤ: 左を濃く、右へ向かって写真を透かす */}
      <div aria-hidden="true" className="absolute inset-0 bg-white/55 backdrop-blur-[2px]" />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.86)_42%,rgba(255,255,255,0.35)_72%,rgba(255,255,255,0.1)_100%)] max-md:bg-[linear-gradient(to_bottom,rgba(255,255,255,0.7),rgba(255,255,255,0.92))]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent" />

      {/* 細いグリッド線(奥行きの演出) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#7A1E35_1px,transparent_1px),linear-gradient(to_bottom,#7A1E35_1px,transparent_1px)] [background-size:96px_96px] [mask-image:linear-gradient(to_right,black,transparent_60%)]"
      />

      <Container className="relative py-20 md:py-32">
        <p
          className="flex items-center gap-3 text-[clamp(0.95rem,1.8vw,1.35rem)] font-bold tracking-[0.08em] text-brand-500 animate-fade-up md:gap-4"
          style={{ animationDelay: "0.1s" }}
        >
          <span aria-hidden="true" className="h-0.5 w-8 shrink-0 origin-left animate-grow-x bg-brand-500 md:w-12" />
          {dict.hero.kicker}
        </p>

        <h1 className="mt-6 text-[clamp(2rem,5.6vw,4.4rem)] font-black leading-[1.3] tracking-[0.02em] text-ink md:mt-8">
          <span className="line-mask">
            <span style={{ animationDelay: "0.3s" }}>{dict.hero.titleLine1}</span>
          </span>
          <span className="line-mask">
            <span style={{ animationDelay: "0.45s" }}>
              <span className="text-brand-500">{dict.hero.titleHighlight}</span>
              {dict.hero.titleLine2}
            </span>
          </span>
        </h1>

        <div
          className="mt-10 grid gap-3 animate-fade-up sm:flex sm:flex-wrap md:mt-12"
          style={{ animationDelay: "0.85s" }}
        >
          <Button href={`${localePath("/", locale)}#services`} size="lg">
            {dict.buttons.viewServices}
          </Button>
          <Button href={localePath("/contact", locale)} size="lg" variant="secondary">
            {dict.buttons.contact}
          </Button>
        </div>
      </Container>

      {/* 縦書きのサイドラベル */}
      <p
        aria-hidden="true"
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 text-[11px] font-bold uppercase tracking-[0.4em] text-ink/40 lg:block"
      >
        Sales Bond Co., Ltd. — Since 2024
      </p>

      {/* スクロールインジケーター */}
      <div aria-hidden="true" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex">
        <span className="text-[10px] font-bold uppercase tracking-[0.35em] text-ink/50">Scroll</span>
        <span className="relative h-14 w-px overflow-hidden bg-ink/15">
          <span className="absolute inset-x-0 top-0 h-1/3 animate-scroll-dot bg-brand-500" />
        </span>
      </div>
    </section>
  );
}
