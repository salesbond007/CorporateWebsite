import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SecurityLayersDiagram, ServiceRows } from "@/components/services/SecurityLayers";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import { communityCategory, serviceCategories, vendorCategory } from "@/lib/site";

type Props = { locale: Locale };

/** トップページのサービス。コミュニティ事業・セキュリティ対策事業(守りの層の図つき)・AI/セキュリティ企業向け事業の順に並べる。 */
export function ServicesSection({ locale }: Props) {
  const security = serviceCategories[0].services[0];
  const categories = [communityCategory, security, vendorCategory];

  return (
    <section id="services" className="relative isolate scroll-mt-20 overflow-x-clip bg-white py-24 md:py-36">
      <Container>
        <SectionTitle en="Services" ja="サービス" />
        <Reveal variant="none">
          <span
            aria-hidden="true"
            className="mt-8 block h-[2px] w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-[1400ms] ease-expo group-data-[visible=true]/reveal:scale-x-100 md:mt-10"
          />
        </Reveal>

        {categories.map((cat, ci) => (
          <div
            key={cat.slug}
            className={`grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 ${ci === 0 ? "mt-14 md:mt-20" : "mt-20 border-t border-ink/10 pt-14 md:mt-28 md:pt-20"}`}
          >
            <div className={cat === security ? "lg:sticky lg:top-24" : undefined}>
              <Reveal variant="up">
                <p className="flex items-baseline gap-3 text-xs font-bold uppercase tracking-[0.24em] text-brand-500">
                  <span className="text-2xl font-black tracking-normal">{cat.number}</span>
                  {cat.subtitle}
                </p>
                <h3 className="mt-3 text-[clamp(1.5rem,2.8vw,2rem)] font-black tracking-[0.06em] text-ink [word-break:auto-phrase]">
                  {cat.title}
                </h3>
                <p className="mt-5 text-[15px] font-bold leading-[2] tracking-[0.04em] text-ink/70">{cat.summary}</p>
              </Reveal>
              {cat === security ? (
                <div className="mx-auto mt-10 max-w-[360px]">
                  <SecurityLayersDiagram layers={(cat.children ?? []).map((s) => s.layer ?? "")} />
                </div>
              ) : null}
            </div>
            <ServiceRows items={cat.children ?? []} locale={locale} />
          </div>
        ))}

        <Reveal variant="up" className="mt-14 flex justify-center md:mt-20">
          <Link
            href={localePath("/services", locale)}
            className="group inline-flex h-14 w-full items-center justify-center gap-6 bg-ink px-9 text-[15px] font-bold tracking-[0.08em] text-white transition-colors hover:bg-brand-500 sm:w-auto"
          >
            サービス一覧を見る
            <span aria-hidden="true" className="grid h-6 w-6 place-items-center rounded-full bg-white text-ink">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M6 3l5 5-5 5" />
              </svg>
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
