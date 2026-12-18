import { Reveal } from "@/components/ui/Reveal";

/*
 * セキュリティ人材LP「収入アップ」。
 * 会社員時代とフリーランスの受取額を、同ランクで比べたイメージを棒グラフで見せる。
 * 具体的な金額は出さず、「約2倍」だけを伝える。
 */

const MONO = "[font-family:var(--font-lp-mono),ui-monospace,monospace]";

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
    </figure>
  );
}

export function TalentIncome() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <Reveal variant="left" className="order-2 lg:order-1">
        <Chart />
      </Reveal>

      <Reveal variant="right" className="order-1 text-center lg:order-2 lg:text-left">
        <p className={`${MONO} flex items-center justify-center gap-3 text-[11px] font-medium tracking-[0.22em] text-brand-400 lg:justify-start`}>
          <span>[04]</span>
          <span
            aria-hidden="true"
            className="h-px w-8 origin-left scale-x-0 bg-current opacity-50 transition-transform delay-300 duration-700 group-data-[visible=true]/reveal:scale-x-100"
          />
          <span>INCOME</span>
        </p>
        <h2 className="mt-5 text-[clamp(1.5rem,3.4vw,2.35rem)] font-black leading-[1.55] [word-break:auto-phrase]">
          フリーランスなら、
          <br />
          受け取る額は会社員時代の
          <span className="whitespace-nowrap">
          <span className="relative isolate inline-block text-brand-500">
            約2倍
            <span
              aria-hidden="true"
              className="absolute inset-x-0 bottom-1 -z-10 h-3 origin-left scale-x-0 bg-[#F7D3DD] transition-transform delay-500 duration-700 group-data-[visible=true]/reveal:scale-x-100"
            />
          </span>
          に
          </span>
        </h2>
        <ul className="mx-auto mt-7 max-w-xl space-y-3 text-left lg:mx-0">
          {[
            "高単価なフリーランスのセキュリティコンサル・エンジニア案件のご紹介も可能です。",
            "コンサル・SIer・SE在籍時と比べたときの受取額は、フリーランスの方が「2倍」近い結果となっています。",
          ].map((t) => (
            <li key={t} className="flex gap-3 text-[15px] leading-[1.9] text-ink/80">
              <span
                aria-hidden="true"
                className="mt-[0.7em] h-2 w-2 shrink-0 rounded-full bg-[linear-gradient(135deg,#E0577D,#7A1E35)]"
              />
              {t}
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-5 max-w-xl text-left text-[12px] leading-relaxed text-ink/50 lg:mx-0">
          ※ 100%稼働時の報酬で比べたイメージです。案件や稼働時間によって異なります。
        </p>
      </Reveal>
    </div>
  );
}
