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

function PersonIcon({ step, className }: { step: number; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2 };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {step === 0 ? (
        <g {...p}>
          <path d="M3 12l13-6 13 6-13 6z" />
          <path d="M9 15v6c2 2 4.5 3 7 3s5-1 7-3v-6M29 12v7" />
        </g>
      ) : step === 1 ? (
        <g {...p}>
          <circle cx="13" cy="10" r="4.5" />
          <path d="M4 27c1.2-5 4.6-8 9-8 2 0 3.8.6 5.2 1.8M21 21h8M25 17l4 4-4 4" />
        </g>
      ) : step === 2 ? (
        <g {...p}>
          <rect x="4" y="7" width="24" height="15" />
          <path d="M2 26h28M12 12l-3 3 3 3M20 12l3 3-3 3" />
        </g>
      ) : (
        <g {...p}>
          <circle cx="16" cy="12" r="7" />
          <path d="M11 18l-2 10 7-3 7 3-2-10M13.5 12l2 2 3.5-4" />
        </g>
      )}
    </svg>
  );
}

function CompanyIcon({ index, className }: { index: number; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2 };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {index === 0 ? (
        <g {...p}>
          <rect x="7" y="5" width="18" height="22" />
          <path d="M11 10h3M18 10h3M11 15h3M18 15h3M14 27v-6h4v6" />
        </g>
      ) : index === 1 ? (
        <g {...p}>
          <path d="M16 4l10 4v7c0 6.5-4.2 11-10 13-5.8-2-10-6.5-10-13V8z" />
          <path d="M11.5 16l3 3 6-6.5" />
        </g>
      ) : (
        <g {...p}>
          <circle cx="16" cy="16" r="12" />
          <path d="M4 16h24M16 4c3.5 3.5 5 7.5 5 12s-1.5 8.5-5 12M16 4c-3.5 3.5-5 7.5-5 12s1.5 8.5 5 12" />
        </g>
      )}
    </svg>
  );
}

/** 参加者(学生から第一人者まで、線でつながる)と参加企業 */
export function Participants({
  people,
  organizations,
}: {
  people: { title: string; note: string }[];
  organizations: { title: string; note: string }[];
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
      <Reveal variant="up" className="border border-ink/10 bg-white p-7 md:p-10">
        <p className="text-xs font-bold tracking-[0.28em] text-brand-500">PARTICIPANTS</p>
        <h3 className="mt-2 text-2xl font-black tracking-[0.04em]">参加者</h3>
        <p className="mt-2 text-sm text-ink/60">学生から第一人者まで</p>
        <ol className="relative mt-8">
          <span
            aria-hidden="true"
            className="absolute bottom-6 left-6 top-6 w-[2px] origin-top scale-y-0 bg-brand-500/40 transition-transform delay-300 duration-[1400ms] ease-expo group-data-[visible=true]/reveal:scale-y-100"
          />
          {people.map((p, i) => (
            <li
              key={p.title}
              className="relative flex items-center gap-5 py-3 opacity-0 transition-all duration-700 ease-expo [transform:translateX(-12px)] group-data-[visible=true]/reveal:opacity-100 group-data-[visible=true]/reveal:[transform:none]"
              style={{ transitionDelay: `${300 + i * 200}ms` }}
            >
              <span
                className={cn(
                  "relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full",
                  i === people.length - 1 ? "bg-brand-500 text-white" : "border-2 border-brand-500 bg-white text-brand-500",
                )}
              >
                <PersonIcon step={i} className="h-6 w-6" />
              </span>
              <div>
                <p className="font-black leading-snug">{p.title}</p>
                <p className="mt-1 text-sm text-ink/60">{p.note}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal variant="up" delay={150} className="bg-ink p-7 text-white md:p-10">
        <p className="text-xs font-bold tracking-[0.28em] text-white/60">COMPANIES</p>
        <h3 className="mt-2 text-2xl font-black tracking-[0.04em]">参加企業</h3>
        <p className="mt-2 text-sm text-white/60">課題を持つ企業も、セキュリティ企業も</p>
        <ul className="mt-8 space-y-4">
          {organizations.map((o, i) => (
            <li
              key={o.title}
              className="flex items-center gap-5 bg-white/[0.06] p-5 opacity-0 transition-all duration-700 ease-expo [transform:translateY(12px)] group-data-[visible=true]/reveal:opacity-100 group-data-[visible=true]/reveal:[transform:none]"
              style={{ transitionDelay: `${450 + i * 200}ms` }}
            >
              <span className="grid h-12 w-12 shrink-0 place-items-center bg-brand-500 text-white">
                <CompanyIcon index={i} className="h-6 w-6" />
              </span>
              <div>
                <p className="font-black leading-snug">{o.title}</p>
                <p className="mt-1 text-sm text-white/60">{o.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
