import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/*
 * SecuriTown LPの図: イベント例の行、参加者・参加企業、アイコン。
 * 表示されたときに動く(Reveal の data-visible を参照)。数値は使わない。
 */

type EventIconName = "people" | "stage" | "compare" | "online";

/** イベント例のアイコン(線画) */
export function EventIcon({ name, className }: { name: string; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2 };
  const n = name as EventIconName;
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      {n === "people" ? (
        <g {...p}>
          <circle cx="16" cy="17" r="6" />
          <circle cx="32" cy="17" r="6" />
          <path d="M5 39c1.5-7 6-10 11-10s9.5 3 11 10M21 39c1.5-7 6-10 11-10s9.5 3 11 10" />
        </g>
      ) : n === "stage" ? (
        <g {...p}>
          <rect x="6" y="7" width="36" height="22" />
          <path d="M14 14h20M14 20h12M24 29v6M14 41l10-6 10 6" />
        </g>
      ) : n === "compare" ? (
        <g {...p}>
          <rect x="6" y="10" width="15" height="28" />
          <rect x="27" y="10" width="15" height="28" />
          <path d="M10 18h7M10 24h7M31 18h7M31 24h7M10 30h4M31 30h4" />
        </g>
      ) : (
        <g {...p}>
          <circle cx="24" cy="24" r="17" />
          <path d="M7 24h34M24 7c5 5 7 11 7 17s-2 12-7 17M24 7c-5 5-7 11-7 17s2 12 7 17" />
        </g>
      )}
    </svg>
  );
}

/** 参加するメリットの見出しアイコン */
export function WhoIcon({ who, className }: { who: string; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2 };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {who === "個人" ? (
        <g {...p}>
          <circle cx="16" cy="11" r="5" />
          <path d="M6 27c1.5-6 5.5-9 10-9s8.5 3 10 9" />
        </g>
      ) : who === "企業" ? (
        <g {...p}>
          <rect x="7" y="5" width="18" height="22" />
          <path d="M11 10h3M18 10h3M11 15h3M18 15h3M14 27v-6h4v6" />
        </g>
      ) : (
        <g {...p}>
          <path d="M16 4l10 4v7c0 6.5-4.2 11-10 13-5.8-2-10-6.5-10-13V8z" />
          <path d="M11.5 16l3 3 6-6.5" />
        </g>
      )}
    </svg>
  );
}

type EventItem = { lead: string; label: string; rest: string; for: string[]; photo: string; icon: string };

/** イベント例: 斜めに切った写真と、ワインレッドの帯の見出し。左右を交互に入れ替える */
export function EventRows({ events }: { events: EventItem[] }) {
  return (
    <ol className="space-y-14 md:space-y-20">
      {events.map((e, i) => {
        const flip = i % 2 === 1;
        return (
          <li key={e.label + e.rest} className="grid items-center gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:gap-12">
            <Reveal
              variant={flip ? "right" : "left"}
              className={cn("relative aspect-[16/9] overflow-hidden", flip && "md:order-2")}
            >
              <div
                className="absolute inset-0"
                style={{
                  clipPath: flip ? "polygon(8% 0, 100% 0, 100% 100%, 0 100%)" : "polygon(0 0, 100% 0, 92% 100%, 0 100%)",
                }}
              >
                {e.photo ? (
                  <Image src={e.photo} alt="" fill sizes="(max-width: 768px) 100vw, 640px" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-brand-500 text-white">
                    <EventIcon name={e.icon} className="h-24 w-24 md:h-28 md:w-28" />
                  </div>
                )}
              </div>
            </Reveal>
            <Reveal variant="up" delay={150} className="flex items-center gap-6">
              <div className="min-w-0 flex-1">
                <p className="text-[15px] font-bold leading-relaxed text-ink/80 md:text-base">{e.lead}</p>
                <h3 className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[clamp(1.2rem,2vw,1.5rem)] font-black tracking-[0.02em]">
                  <span className="inline-block -skew-x-12 bg-brand-500 px-4 py-1.5 text-white">
                    <span className="inline-block skew-x-12">{e.label}</span>
                  </span>
                  <span>{e.rest}</span>
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {e.for.map((f) => (
                    <li key={f} className="border border-ink/15 bg-white px-2.5 py-1 text-xs font-bold text-ink/70">
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
              <span
                aria-hidden="true"
                className="shrink-0 select-none text-[clamp(3.5rem,7vw,6rem)] font-black leading-none text-[#E4E4E4]"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}

const PEOPLE_COLORS = [
  { fill: "#7A1E35", text: "#FFFFFF" },
  { fill: "#A04A60", text: "#FFFFFF" },
  { fill: "#CF9DAA", text: "#1A1A1A" },
  { fill: "#F1DDE2", text: "#1A1A1A" },
];
const COMPANY_COLORS = [
  { fill: "#1A1A1A", text: "#FFFFFF" },
  { fill: "#4A4A4A", text: "#FFFFFF" },
  { fill: "#8C8C8C", text: "#FFFFFF" },
  { fill: "#C8C8C8", text: "#1A1A1A" },
];

/**
 * 参加者/参加企業の円グラフ風の図。
 * 区分ごとに同じ大きさで分けており、人数や割合を表すものではない。
 */
export function ParticipantsChart({
  people,
  organizations,
}: {
  people: { title: string; note: string }[];
  organizations: { title: string; note: string }[];
}) {
  const items = [
    ...people.map((p, i) => ({ ...p, ...PEOPLE_COLORS[i % PEOPLE_COLORS.length] })),
    ...organizations.map((o, i) => ({ ...o, ...COMPANY_COLORS[i % COMPANY_COLORS.length] })),
  ];
  const n = items.length;
  const seg = 100 / n;
  const gap = 0.6;
  const R = 140;
  const C = 200;

  const legend = (list: typeof items, offset: number, label: string, en: string) => (
    <div>
      <p className="flex items-baseline gap-3">
        <span className="text-xl font-black tracking-[0.04em]">{label}</span>
        <span className="text-xs font-bold tracking-[0.24em] text-ink/45">{en}</span>
      </p>
      <ul className="mt-4 divide-y divide-ink/10 border-y border-ink/10">
        {list.map((it, k) => (
          <li
            key={it.title}
            className="flex items-start gap-4 py-3.5 opacity-0 transition-all duration-700 ease-expo [transform:translateX(12px)] group-data-[visible=true]/reveal:opacity-100 group-data-[visible=true]/reveal:[transform:none]"
            style={{ transitionDelay: `${600 + (offset + k) * 150}ms` }}
          >
            <span
              className="grid h-7 w-7 shrink-0 place-items-center text-xs font-black"
              style={{ background: it.fill, color: it.text }}
            >
              {String(offset + k + 1).padStart(2, "0")}
            </span>
            <div>
              <p className="font-black leading-snug">{it.title}</p>
              <p className="mt-0.5 text-sm text-ink/60">{it.note}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Reveal variant="none" className="grid items-center gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
      <svg viewBox="0 0 400 400" className="mx-auto h-auto w-full max-w-[26rem]" role="img" aria-label="参加者と参加企業の区分を示す図">
        <g transform={`rotate(-90 ${C} ${C})`}>
          {items.map((it, i) => (
            <circle
              key={it.title}
              cx={C}
              cy={C}
              r={R}
              fill="none"
              stroke={it.fill}
              strokeWidth="62"
              pathLength={100}
              strokeDashoffset={-(i * seg)}
              className="transition-[stroke-dasharray] duration-700 ease-expo [stroke-dasharray:0_100] group-data-[visible=true]/reveal:[stroke-dasharray:var(--d)]"
              style={{ ["--d" as string]: `${seg - gap} ${100 - seg + gap}`, transitionDelay: `${200 + i * 140}ms` }}
            />
          ))}
        </g>
        {items.map((it, i) => {
          const ang = ((i + 0.5) * (360 / n) - 90) * (Math.PI / 180);
          return (
            <text
              key={`t${it.title}`}
              x={C + R * Math.cos(ang)}
              y={C + R * Math.sin(ang)}
              textAnchor="middle"
              dominantBaseline="central"
              fontSize="15"
              fontWeight="900"
              fill={it.text}
              className="opacity-0 transition-opacity duration-500 group-data-[visible=true]/reveal:opacity-100"
              style={{ transitionDelay: `${700 + i * 140}ms` }}
            >
              {String(i + 1).padStart(2, "0")}
            </text>
          );
        })}
        <text x={C} y={C - 14} textAnchor="middle" fontSize="20" fontWeight="900" fill="#7A1E35">
          参加者
        </text>
        <text x={C} y={C + 4} textAnchor="middle" fontSize="12" fontWeight="700" fill="#1A1A1A" fillOpacity="0.4">
          ／
        </text>
        <text x={C} y={C + 26} textAnchor="middle" fontSize="20" fontWeight="900" fill="#1A1A1A">
          参加企業
        </text>
      </svg>
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
        {legend(items.slice(0, people.length), 0, "参加者", "PARTICIPANTS")}
        {legend(items.slice(people.length), people.length, "参加企業", "COMPANIES")}
      </div>
    </Reveal>
  );
}

