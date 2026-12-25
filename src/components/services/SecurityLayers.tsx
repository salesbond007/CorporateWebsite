import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { localePath } from "@/i18n/path";
import type { Locale } from "@/i18n/config";
import type { Service } from "@/lib/site";

/*
 * セキュリティ対策事業の「守りの層」。
 * 中心の企業を、人材・仕組み・ツールの輪が囲む図と、各層に対応するサービスの一覧。
 * 輪の数は層の数(layers の長さ)に合わせて変わる。
 */

// 内側から外側への色(単色の濃淡)
const SHADES = [
  { fill: "#7A1E35", text: "#FFFFFF" },
  { fill: "#A04A60", text: "#FFFFFF" },
  { fill: "#CF9DAA", text: "#1A1A1A" },
  { fill: "#F1DDE2", text: "#1A1A1A" },
];
const CENTER_R = 47;
const OUTER_R = 227;
const C = 240;
const NUM = ["", "1", "2", "3", "4", "5"];

function ringsFor(n: number) {
  const band = (OUTER_R - CENTER_R) / n;
  // 3層のときは 濃い・中間・淡い の3色を使う
  const shades = n === 3 ? [SHADES[0], SHADES[1], SHADES[3]] : SHADES;
  return Array.from({ length: n }, (_, i) => ({
    r: CENTER_R + band * (i + 1),
    ...shades[Math.min(i, shades.length - 1)],
  }));
}

export function SecurityLayersDiagram({ layers }: { layers: string[] }) {
  const RINGS = ringsFor(layers.length);
  return (
    <Reveal variant="none">
      <svg
        viewBox="0 0 480 480"
        className="mx-auto h-auto w-full max-w-[440px]"
        role="img"
        aria-label={`企業を中心に、${layers.join("・")}の${NUM[layers.length] ?? layers.length}つの層で守りを固める図`}
      >
        {/* 外側から描画し、表示時は内側から順に広がる */}
        {[...RINGS].reverse().map((ring, ri) => {
          const i = RINGS.length - 1 - ri;
          const inner = i === 0 ? CENTER_R : RINGS[i - 1].r;
          const labelY = C - (ring.r + inner) / 2;
          return (
            <g
              key={ring.r}
              style={{
                transformBox: "view-box",
                transformOrigin: `${C}px ${C}px`,
                transitionDelay: `${200 + i * 160}ms`,
              }}
              className="scale-75 opacity-0 transition-all duration-1000 ease-expo group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100"
            >
              <circle cx={C} cy={C} r={ring.r} fill={ring.fill} />
              <text
                x={C}
                y={labelY}
                textAnchor="middle"
                dominantBaseline="central"
                fill={ring.text}
                fontSize="15"
                fontWeight="700"
                letterSpacing="2"
              >
                {layers[i]}
              </text>
            </g>
          );
        })}
        <g
          style={{ transformBox: "view-box", transformOrigin: `${C}px ${C}px` }}
          className="scale-50 opacity-0 transition-all duration-700 ease-expo group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100"
        >
          <circle cx={C} cy={C} r={CENTER_R} fill="#FFFFFF" />
          <text x={C} y={C} textAnchor="middle" dominantBaseline="central" fill="#1A1A1A" fontSize="17" fontWeight="900" letterSpacing="2">
            企業
          </text>
        </g>
      </svg>
    </Reveal>
  );
}

/** 各層に対応するサービスの一覧(参考: 小見出し・大見出し・説明・丸い矢印ボタン) */
export function ServiceRows({
  items,
  locale,
  headingLevel = "h3",
}: {
  items: Service[];
  locale: Locale;
  headingLevel?: "h3" | "h4";
}) {
  const Heading = headingLevel;
  return (
    <ul className="border-t border-ink/10">
      {items.map((s, i) => {
        const body = (
          <>
            <span className="min-w-0 flex-1">
              <span className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-ink/45">
                <span className="text-brand-500">{s.number}</span>
                {s.layer ? `${s.layer}の守り` : s.subtitle}
              </span>
              <Heading className="mt-2 text-[clamp(1.35rem,2.4vw,1.8rem)] font-black leading-snug tracking-[0.04em] text-ink transition-colors [word-break:auto-phrase] group-hover/row:text-brand-500">
                {s.title}
              </Heading>
              <span className="mt-3 block text-[15px] leading-[2] tracking-[0.03em] text-ink/65">
                {s.summary}
              </span>
            </span>
            {s.href ? (
              <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-[1.5px] border-ink text-ink transition-colors duration-300 group-hover/row:border-brand-500 group-hover/row:bg-brand-500 group-hover/row:text-white md:h-14 md:w-14"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M6 3l5 5-5 5" />
                </svg>
              </span>
            ) : (
              <span aria-hidden="true" className="hidden w-14 shrink-0 md:block" />
            )}
          </>
        );
        const cls = "group/row flex items-center gap-6 py-8 md:gap-10 md:py-10";
        return (
          <li key={s.slug} id={s.slug} className="relative scroll-mt-24 border-b border-ink/10">
            <Reveal variant="up" delay={i * 90}>
              <span
                aria-hidden="true"
                className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-brand-500 transition-transform duration-1000 ease-expo group-data-[visible=true]/reveal:scale-x-100"
                style={{ transitionDelay: `${300 + i * 90}ms` }}
              />
              {s.href ? (
                <Link href={localePath(s.href, locale)} className={cls}>
                  {body}
                </Link>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
