/*
 * セキュリティ人材LP「よくある質問」。
 * <details> を使ったアコーディオン(JavaScript不要)。最初の質問だけ開いておく。
 */

export const talentFaqItems = [
  {
    q: "利用料金はかかりますか？",
    a: "一切かかりません。登録、面談、案件のご案内、コミュニティへの参加まで、すべて無料でご利用いただけます。",
  },
  {
    q: "リモート案件はありますか？",
    a: "リモート中心の案件もございます。初回の打ち合わせや報告など、要所で訪問がある案件もあります。ご希望は担当者にご相談ください。",
  },
  {
    q: "会社員でも利用できますか？",
    a: "はい、ご利用いただけます。1時間のスポット相談や月20時間からなど、本業と両立しやすい案件もあります。勤務先の副業の規定はご自身でご確認ください。",
  },
  {
    q: "単価はどのように決まりますか？",
    a: "ご経験と業務の範囲をもとに、当社が企業と交渉して決めます。ご希望の単価があれば、面談でお聞かせください。",
  },
  {
    q: "契約の形はどうなりますか？",
    a: "当社と業務委託（準委任）で契約します。企業とのやり取りや請求は、当社が窓口になります。",
  },
  {
    q: "独立を考えている段階でも相談できますか？",
    a: "はい。セキュプロコミュニティでは、独立の相談や情報交換会も行っています。お気軽にご参加ください。",
  },
] as const;

const MONO = "[font-family:var(--font-lp-mono),ui-monospace,monospace]";

export function TalentFaq() {
  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {talentFaqItems.map((item, i) => (
        <details
          key={item.q}
          open={i === 0}
          className="group rounded-2xl bg-white ring-1 ring-ink/[0.07] transition duration-300 hover:-translate-y-0.5 hover:ring-brand-200 open:shadow-[0_24px_50px_-30px_rgba(122,30,53,0.45)] open:ring-brand-200 [&_summary::-webkit-details-marker]:hidden"
        >
          <summary className="flex cursor-pointer list-none items-center gap-4 px-5 py-5 md:px-7">
            <span
              className={`${MONO} grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[linear-gradient(135deg,#E0577D,#7A1E35)] text-sm font-bold text-white shadow-[0_0_18px_-6px_rgba(224,87,125,0.8)]`}
            >
              Q
            </span>
            <span className="flex-1 text-[15px] font-black leading-snug text-ink md:text-base">
              {item.q}
            </span>
            <span
              aria-hidden="true"
              className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-500 transition-transform duration-300 group-open:rotate-45"
            >
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </span>
          </summary>
          <div className="flex gap-4 px-5 pb-6 group-open:animate-fade-up md:px-7">
            <span
              className={`${MONO} grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-sm font-bold text-brand-500 ring-1 ring-brand-100`}
            >
              A
            </span>
            <p className="flex-1 pt-1.5 text-[15px] leading-[1.95] text-ink/75">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
