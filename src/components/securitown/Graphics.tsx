import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

/*
 * SecuriTown LPの図: つながり方の流れ、参加者の階段、イベントのアイコン。
 * 表示されたときに動く(Reveal の data-visible を参照)。数値は使わない。
 */

/** 課題を持つ企業 → SecuriTown → プロ・セキュリティ企業 → 解決と学び */
export function FlowDiagram({ steps }: { steps: { title: string; body: string }[] }) {
  return (
    <Reveal variant="none">
      <ol className="grid gap-0 md:grid-cols-4">
        {steps.map((s, i) => {
          const center = i === 1;
          return (
            <li key={s.title} className="relative flex md:flex-col">
              {/* つなぐ矢印(スマホは縦、PCは横) */}
              {i < steps.length - 1 ? (
                <>
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-7 top-14 hidden h-[calc(100%-3.5rem)] w-[2px] origin-top scale-y-0 bg-brand-500 transition-transform duration-700 ease-expo max-md:block",
                      "group-data-[visible=true]/reveal:scale-y-100",
                    )}
                    style={{ transitionDelay: `${300 + i * 350}ms` }}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-14 right-0 top-7 hidden h-[2px] origin-left scale-x-0 bg-brand-500 transition-transform duration-700 ease-expo md:block",
                      "group-data-[visible=true]/reveal:scale-x-100",
                    )}
                    style={{ transitionDelay: `${300 + i * 350}ms` }}
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute right-0 top-[1.4rem] hidden h-0 w-0 border-y-[6px] border-l-[9px] border-y-transparent border-l-brand-500 opacity-0 transition-opacity duration-300 md:block",
                      "group-data-[visible=true]/reveal:opacity-100",
                    )}
                    style={{ transitionDelay: `${900 + i * 350}ms` }}
                  />
                </>
              ) : null}
              <span
                className={cn(
                  "relative z-10 grid h-14 w-14 shrink-0 scale-50 place-items-center rounded-full text-lg font-black opacity-0 transition-all duration-700 ease-expo",
                  "group-data-[visible=true]/reveal:scale-100 group-data-[visible=true]/reveal:opacity-100",
                  center ? "bg-brand-500 text-white" : "border-2 border-brand-500 bg-white text-brand-500",
                )}
                style={{ transitionDelay: `${i * 350}ms` }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <div
                className={cn(
                  "translate-y-3 pb-10 pl-5 opacity-0 transition-all duration-700 ease-expo md:pb-0 md:pl-0 md:pr-6 md:pt-6",
                  "group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100",
                )}
                style={{ transitionDelay: `${150 + i * 350}ms` }}
              >
                <p className={cn("text-lg font-black tracking-[0.02em]", center && "text-brand-500")}>{s.title}</p>
                <p className="mt-2 text-sm leading-[1.9] text-ink/70">{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Reveal>
  );
}

/** 学生から第一人者までの階段(高さは段の順番を表すだけで、数値ではない) */
export function PeopleStairs({ people }: { people: { title: string; note: string }[] }) {
  return (
    <Reveal variant="none" className="relative">
      <div className="relative flex h-64 items-end gap-2 border-b-2 border-ink sm:gap-3 md:h-80">
        {people.map((p, i) => (
          <div key={p.title} className="flex h-full flex-1 flex-col justify-end">
            <div
              className={cn(
                "relative origin-bottom scale-y-0 transition-transform duration-1000 ease-expo",
                "group-data-[visible=true]/reveal:scale-y-100",
                i === people.length - 1 ? "bg-brand-500" : i === 0 ? "bg-[#F1DDE2]" : i === 1 ? "bg-[#CF9DAA]" : "bg-[#A04A60]",
              )}
              style={{ height: `${20 + i * 22}%`, transitionDelay: `${200 + i * 220}ms` }}
            >
              <span className={cn("absolute left-3 top-3 text-sm font-black", i < 2 ? "text-ink/70" : "text-white")}>
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
          </div>
        ))}
      </div>
      <ul className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
        {people.map((p) => (
          <li key={p.title}>
            <p className="text-[13px] font-black leading-snug sm:text-[15px]">{p.title}</p>
            <p className="mt-1 hidden text-xs leading-relaxed text-ink/60 sm:block">{p.note}</p>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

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
