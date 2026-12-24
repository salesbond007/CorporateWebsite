import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SecurityLayersDiagram, ServiceRows } from "@/components/services/SecurityLayers";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import { communityCategory, eventCategory, serviceCategories } from "@/lib/site";

type Props = { locale: Locale };

/** トップページのサービス。守りの層の図と各層のサービス一覧、その下にコミュニティ(SecuriTown)とイベント事業。 */
export function ServicesSection({ locale }: Props) {
  const category = serviceCategories[0].services[0];
  const items = category.children ?? [];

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
        <Reveal variant="up" delay={150}>
          <p className="mt-8 max-w-3xl text-[clamp(1rem,1.6vw,1.15rem)] font-bold leading-[2] tracking-[0.04em] text-ink md:mt-10">
            {category.summary}
          </p>
        </Reveal>

        <div className="mt-12 grid items-start gap-12 md:mt-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-[calc(50vh-13.75rem)]">
            <SecurityLayersDiagram layers={items.map((s) => s.layer ?? "")} />
          </div>
          <ServiceRows items={items} locale={locale} />
        </div>

        {/* コミュニティ事業(SecuriTown)・イベント事業 */}
        {[communityCategory, eventCategory].map((cat) => (
          <div key={cat.slug} className="mt-20 grid items-start gap-8 border-t border-ink/10 pt-14 md:mt-28 md:pt-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
            <Reveal variant="up">
              <p className="flex items-baseline gap-3 text-xs font-bold uppercase tracking-[0.24em] text-brand-500">
                {cat.subtitle}
              </p>
              <h3 className="mt-3 text-[clamp(1.5rem,2.8vw,2rem)] font-black tracking-[0.06em] text-ink">
                {cat.title}
              </h3>
              <p className="mt-5 text-[15px] font-bold leading-[2] tracking-[0.04em] text-ink/70">
                {cat.summary}
              </p>
            </Reveal>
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
