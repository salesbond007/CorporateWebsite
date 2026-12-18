import { Container } from "./Container";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
};

/** 下層ページ共通の見出し。白地に英字の透かしとワインレッドのラベル。 */
export function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-ink/10 bg-white">
      {eyebrow ? (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -right-4 top-6 -z-10 select-none whitespace-nowrap text-[clamp(5rem,15vw,14rem)] font-black leading-none tracking-tight text-brand-500/[0.04]"
        >
          {eyebrow}
        </p>
      ) : null}
      <Container className="relative py-16 md:py-24">
        <Reveal variant="none">
          {eyebrow ? (
            <p className="flex items-center gap-3 text-sm font-bold tracking-[0.12em] text-brand-500">
              <span
                aria-hidden="true"
                className="h-px w-10 origin-left scale-x-0 bg-current transition-transform delay-200 duration-1000 ease-expo group-data-[visible=true]/reveal:scale-x-100"
              />
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-4 max-w-4xl translate-y-4 text-[clamp(2rem,4.6vw,3.4rem)] font-black leading-[1.3] tracking-[0.03em] text-ink opacity-0 transition-all duration-1000 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
            {title}
          </h1>
          {description ? (
            <p className="mt-6 max-w-2xl translate-y-4 text-[15px] leading-[2] text-ink/75 opacity-0 transition-all delay-200 duration-1000 ease-expo group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100 md:text-base">
              {description}
            </p>
          ) : null}
        </Reveal>
      </Container>
    </section>
  );
}
