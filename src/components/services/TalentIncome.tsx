import { Reveal } from "@/components/ui/Reveal";

/*
 * セキュリティ人材LP「収入アップ」。
 * 会社員時代とフリーランスの受取額を、同ランクで比べたイメージを棒グラフで見せる。
 * 具体的な金額は出さず、「約2倍」だけを伝える。グラフだけを置く。
 */

function Chart() {
  return (
    <figure className="relative bg-white p-6 shadow-[0_30px_70px_-40px_rgba(122,30,53,0.45)] ring-1 ring-brand-100/70 sm:p-8">
      <figcaption className="border-b border-ink/10 pb-3 text-center">
        <span className="block text-[14px] font-black text-ink sm:text-[15px]">同ランクで比較したときの月額イメージ</span>
        <span className="mt-0.5 block text-[12px] text-ink/55">（シニアコンサルレベルで比較）</span>
      </figcaption>

      <div className="relative mt-6 grid h-64 grid-cols-2 items-end gap-8 border-b-2 border-ink/15 px-4 sm:h-72 sm:gap-12 sm:px-8">
        {/* 会社員時代 */}
        <div className="flex h-full flex-col justify-end">
          <div className="h-[38%] origin-bottom scale-y-0 border-2 border-ink/25 bg-[repeating-linear-gradient(135deg,rgba(26,7,16,0.04)_0_6px,transparent_6px_12px)] transition-transform delay-300 duration-1000 ease-out group-data-[visible=true]/reveal:scale-y-100" />
        </div>
        {/* フリーランス */}
        <div className="relative flex h-full flex-col justify-end">
          <p className="mb-2 translate-y-2 text-center opacity-0 transition duration-700 delay-[1700ms] group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100">
            <span className="inline-block bg-[linear-gradient(135deg,#E0577D,#7A1E35)] bg-clip-text text-[clamp(2rem,4.4vw,2.9rem)] font-black leading-none text-transparent">
              約2倍
            </span>
          </p>
          <div className="relative h-[76%] origin-bottom scale-y-0 bg-[linear-gradient(180deg,#E0577D,#A83B57_55%,#7A1E35)] shadow-[0_20px_40px_-20px_rgba(122,30,53,0.8)] transition-transform delay-700 duration-1000 ease-out group-data-[visible=true]/reveal:scale-y-100" />
        </div>

        {/* 「約2倍」の矢印とラベル */}
        <svg
          viewBox="0 0 100 60"
          aria-hidden="true"
          className="pointer-events-none absolute left-[24%] top-[30%] w-[22%] text-brand-400 opacity-0 transition-opacity delay-[1500ms] duration-700 group-data-[visible=true]/reveal:opacity-100"
        >
          <path
            d="M6 54 C 30 50, 55 34, 84 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray="1"
            pathLength={1}
            className="animate-draw [animation-delay:1.6s]"
          />
          <path d="M70 8 L92 4 L86 26 Z" fill="currentColor" />
        </svg>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-8 px-4 text-center text-[12px] font-bold leading-snug sm:gap-12 sm:px-8 sm:text-[13px]">
        <span className="text-ink/50">
          大手コンサル
          <br />
          ファーム在籍時
        </span>
        <span className="text-brand-500">
          フリーランス
          <br />
          コンサル
        </span>
      </div>
      <p className="mt-5 text-center text-[11px] leading-relaxed text-ink/45">
        ※ 100%稼働時の報酬で比べたイメージです。案件や稼働時間によって異なります。
      </p>
    </figure>
  );
}

export function TalentIncome() {
  return (
    <Reveal variant="up" className="mx-auto max-w-xl">
      <Chart />
    </Reveal>
  );
}
