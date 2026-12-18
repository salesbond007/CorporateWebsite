import { Reveal } from "@/components/ui/Reveal";

/*
 * セキュリティ人材LP「契約について」。
 * 企業 → 当社(業務委託) → 個人(業務委託契約) の流れを、動きをつけずに図で示す。
 */

function BuildingIcon() {
  return (
    <svg viewBox="0 0 48 56" className="h-14 w-12" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M6 54V4h36v50" />
      <path d="M2 54h44" />
      <path d="M15 14h4M29 14h4M15 24h4M29 24h4M15 34h4M29 34h4" strokeWidth="3" />
      <path d="M20 54V44h8v10" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 48 56" className="h-14 w-12" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="M24 3 44 10v16c0 14-9 23-20 28C13 49 4 40 4 26V10z" />
      <path d="m15 28 7 7 12-13" strokeWidth="3" />
    </svg>
  );
}

function PersonIcon() {
  return (
    <svg viewBox="0 0 48 56" className="h-14 w-12" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <circle cx="24" cy="15" r="10" />
      <path d="M4 54c1-14 9-22 20-22s19 8 20 22" />
    </svg>
  );
}

function Party({ label, sub, icon, accent = false }: { label: string; sub?: string[]; icon: React.ReactNode; accent?: boolean }) {
  return (
    <div className={`flex w-full flex-col items-stretch border ${accent ? "border-brand-500" : "border-ink/15"} bg-white`}>
      <p className={`px-2 py-1.5 text-center text-[13px] font-bold tracking-[0.08em] text-white ${accent ? "bg-brand-500" : "bg-[#6E6A74]"}`}>
        {label}
      </p>
      <div className={`grid flex-1 place-items-center gap-1 px-3 py-5 ${accent ? "text-brand-500" : "text-ink/55"}`}>
        {icon}
        {sub ? (
          <p className="text-center text-[11px] font-bold leading-snug text-ink/60">
            {sub.map((l) => (
              <span key={l} className="block whitespace-nowrap">
                {l}
              </span>
            ))}
          </p>
        ) : null}
      </div>
    </div>
  );
}

function Link({ label, strong = false }: { label: string; strong?: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1.5 py-2 md:px-1">
      <span
        className={`whitespace-nowrap px-2 py-1 text-[11.5px] font-bold tracking-[0.04em] ${
          strong ? "bg-brand-500 text-white" : "border border-ink/20 bg-white text-ink/70"
        }`}
      >
        {label}
      </span>
      {/* 横(PC)/縦(スマホ)の両向き矢印 */}
      <svg viewBox="0 0 80 12" className="hidden h-3 w-full min-w-[4rem] md:block" aria-hidden="true">
        <path d="M2 6h76M8 1 2 6l6 5M72 1l6 5-6 5" fill="none" stroke={strong ? "#7A1E35" : "#8A8590"} strokeWidth="1.8" />
      </svg>
      <svg viewBox="0 0 12 32" className="h-8 w-3 md:hidden" aria-hidden="true">
        <path d="M6 2v28M1 8l5-6 5 6M1 24l5 6 5-6" fill="none" stroke={strong ? "#7A1E35" : "#8A8590"} strokeWidth="1.8" />
      </svg>
    </div>
  );
}

export function TalentContract() {
  return (
    <Reveal variant="up">
      <div className="grid items-center gap-10 bg-white px-6 py-10 shadow-[0_30px_60px_-50px_rgba(122,30,53,0.4)] sm:px-10 md:py-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-12 lg:px-14">
        <div>
          <h2 className="text-[clamp(1.4rem,3vw,1.85rem)] font-black tracking-[0.08em] text-ink">契約について</h2>
          <p className="mt-6 text-[15px] leading-[2.1] tracking-[0.05em] text-ink/80">
            支援先企業から当社が業務を受託し、当社から皆さまへ業務を委託する形で、業務委託契約を締結します。
          </p>
          <p className="mt-3 text-[15px] leading-[2.1] tracking-[0.05em] text-ink/80">
            そのため、<strong className="font-bold text-brand-500">契約当事者は当社と皆さまの二者</strong>です。
          </p>
        </div>

        <figure aria-label="契約の流れ: 企業から当社が業務を受託し、当社と皆さまが業務委託契約を結びます">
          <div className="mx-auto grid max-w-[14rem] grid-cols-1 items-stretch md:max-w-none md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)]">
            <Party label="企業" sub={["支援先企業"]} icon={<BuildingIcon />} />
            <Link label="業務委託" />
            <Party label="セキュプロ" sub={["セールスボンド", "株式会社"]} icon={<ShieldIcon />} accent />
            <Link label="業務委託契約" strong />
            <Party label="個人の皆さま" sub={["エンジニア", "コンサルタント"]} icon={<PersonIcon />} />
          </div>
          <figcaption className="mt-4 text-center text-[12px] leading-relaxed text-ink/55">
            皆さまの契約の相手方は当社（セールスボンド株式会社）です。
          </figcaption>
        </figure>
      </div>
    </Reveal>
  );
}
