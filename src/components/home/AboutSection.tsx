import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";

/*
 * トップページ「About us / 私たちについて」。
 * 使命の一文と、企業とセキュリティのプロをつなぐハブの図、3つの役割(つなぐ・集める・つくる)を並べる。
 */

const pillars = [
  { no: "01", verb: "つなぐ", label: "人", text: "企業の課題に合わせて、顧問やプロ人材を届ける" },
  { no: "02", verb: "集める", label: "知見", text: "セキュリティのプロが学び合い、交流するコミュニティを運営する" },
  { no: "03", verb: "つくる", label: "ソリューション", text: "企業の守りを支える、セキュリティソリューションを開発する" },
];

/* ハブの図: 中心のセールスボンドから、3つの役割へ線がのび、光の粒が行き来する */
function HubDiagram() {
  const nodes = [
    { x: 200, y: 52, ...pillars[0] },
    { x: 328, y: 274, ...pillars[1] },
    { x: 72, y: 274, ...pillars[2] },
  ];
  return (
    <svg viewBox="0 0 400 360" className="h-auto w-full" role="img" aria-label="セールスボンドを中心に、人・知見・ソリューションをつなぐ図">
      {/* 外周の点線(ゆっくり回る) */}
      <g style={{ transformOrigin: "200px 200px" }} className="animate-[spin_60s_linear_infinite] motion-reduce:animate-none">
        <circle cx="200" cy="200" r="168" fill="none" stroke="#7A1E35" strokeOpacity="0.18" strokeDasharray="2 8" strokeWidth="2" />
      </g>
      <circle cx="200" cy="200" r="118" fill="none" stroke="#1A1A1A" strokeOpacity="0.08" />

      {nodes.map((n, i) => (
        <g key={n.no}>
          <line x1="200" y1="200" x2={n.x} y2={n.y} stroke="#7A1E35" strokeOpacity="0.35" strokeWidth="1.5" />
          <circle r="4" fill="#7A1E35">
            <animateMotion dur="2.8s" begin={`${i * 0.9}s`} repeatCount="indefinite" path={`M200 200 L${n.x} ${n.y}`} />
            <animate attributeName="opacity" values="0;1;1;0" dur="2.8s" begin={`${i * 0.9}s`} repeatCount="indefinite" />
          </circle>
        </g>
      ))}

      {/* 中心 */}
      <circle cx="200" cy="200" r="66" fill="#7A1E35" />
      <circle cx="200" cy="200" r="66" fill="none" stroke="#7A1E35" strokeOpacity="0.35">
        <animate attributeName="r" values="66;92" dur="3s" repeatCount="indefinite" />
        <animate attributeName="stroke-opacity" values="0.4;0" dur="3s" repeatCount="indefinite" />
      </circle>
      <text x="200" y="196" textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF" letterSpacing="1">
        Sales Bond
      </text>
      <text x="200" y="218" textAnchor="middle" fontSize="10" fontWeight="700" fill="#FFFFFF" fillOpacity="0.75" letterSpacing="3">
        HUB
      </text>

      {nodes.map((n) => (
        <g key={`n-${n.no}`}>
          <circle cx={n.x} cy={n.y} r="44" fill="#FFFFFF" stroke="#7A1E35" strokeWidth="2" />
          <text x={n.x} y={n.y - 2} textAnchor="middle" fontSize="16" fontWeight="900" fill="#1A1A1A">
            {n.verb}
          </text>
          <text x={n.x} y={n.y + 17} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#7A1E35">
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function AboutSection({ locale }: { locale: Locale }) {
  return (
    <section id="about" className="relative isolate scroll-mt-20 overflow-hidden bg-white py-24 md:py-36">
      {/* 背景の大きな透かし文字 */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -right-6 top-10 -z-10 select-none whitespace-nowrap text-[clamp(6rem,16vw,15rem)] font-black leading-none tracking-tight text-brand-500/[0.04]"
      >
        About us
      </p>

      <Container>
        <SectionTitle en="About us" ja="私たちについて" />

        <div className="mt-14 grid items-center gap-14 md:mt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <Reveal variant="up">
            <p className="text-[clamp(1.5rem,3.2vw,2.4rem)] font-black leading-[1.6] tracking-[0.04em] text-ink [word-break:auto-phrase]">
              「AI時代のセキュリティに、
              <br />
              <span className="text-brand-500">取り残される会社をなくす</span>」
            </p>
            <p className="mt-8 text-[clamp(1rem,1.6vw,1.125rem)] leading-[2.1] tracking-[0.05em] text-ink/80">
              セールスボンドは、「AI時代のセキュリティに、取り残される会社をなくす」を使命に、
              <strong className="font-bold text-ink">企業とセキュリティのプロをつなぐハブ</strong>です。
            </p>
          </Reveal>
          <Reveal variant="scale" delay={150} className="mx-auto w-full max-w-[26rem]">
            <HubDiagram />
          </Reveal>
        </div>

        {/* 3つの役割 */}
        <ol className="mt-16 grid gap-px bg-ink/10 md:mt-24 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li key={p.no} className="bg-white">
              <Reveal variant="up" delay={i * 120} className="group/p relative h-full px-2 py-8 md:px-8 md:py-10">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-0 h-[3px] w-full origin-left scale-x-0 bg-brand-500 transition-transform delay-300 duration-1000 ease-expo group-data-[visible=true]/reveal:scale-x-100"
                />
                <p className="text-sm font-black tracking-[0.2em] text-brand-500">{p.no}</p>
                <h3 className="mt-3 flex items-baseline gap-3">
                  <span className="text-[clamp(1.6rem,2.6vw,2.1rem)] font-black tracking-[0.08em] text-ink">{p.verb}</span>
                  <span className="text-sm font-bold tracking-[0.1em] text-ink/50">{p.label}</span>
                </h3>
                <p className="mt-4 text-[15px] leading-[2] tracking-[0.04em] text-ink/75">{p.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal variant="up" className="mt-16 flex flex-col gap-8 border-t border-ink/10 pt-12 md:mt-20 md:flex-row md:items-end md:justify-between">
          <p className="max-w-2xl text-[clamp(1.05rem,1.8vw,1.3rem)] font-bold leading-[2] tracking-[0.05em] text-ink">
            人・知見・ソリューションをつなぎ、すべての企業が安心してAI時代に挑戦できる社会をつくります。
          </p>
          <Link
            href={localePath("/company", locale)}
            className="group inline-flex h-14 shrink-0 items-center justify-between gap-6 border-2 border-ink px-7 text-[15px] font-bold tracking-[0.06em] text-ink transition-colors hover:bg-ink hover:text-white"
          >
            会社概要はこちら
            <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}
