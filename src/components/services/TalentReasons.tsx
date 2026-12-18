import { Reveal } from "@/components/ui/Reveal";
import { TalentFlatIllust } from "./TalentFlatIllust";
import { NUM_FONT, SoftBlobs, TalentSectionTitle } from "./TalentSectionTitle";

/*
 * セキュリティ人材LP「セキュプロが選ばれる理由」。
 * イラストと、画面の端まで伸びる白いパネル(見出し・番号・本文)を左右交互に並べる。
 */

const reasons = [
  {
    no: "01",
    title: "週2日から、希望の条件で",
    text: "週2日からのスポット案件から長期のフル稼働まで、多様な案件をご用意しています。働き方とご希望の報酬に合わせてご提案します。",
    scene: "calendar" as const,
  },
  {
    no: "02",
    title: "セキュリティ専門の案件だけを扱う",
    text: "セキュリティ領域に特化しているからこそ、多種多様な案件が集まります。一般的なIT案件サイトでは出会えない案件も、エンジニアからコンサルタントまで幅広くご紹介します。",
    scene: "magnifier" as const,
  },
  {
    no: "03",
    title: "案件は、セキュプロが取りにいく",
    text: "ご希望に合う案件が現時点でなくても、当社の営業担当が企業へ直接提案し、案件を創出します。※",
    note: "※ご希望に添えない場合もございます。",
    scene: "proposal" as const,
  },
  {
    no: "04",
    title: "案件開拓から単価交渉まで、すべて代行",
    text: "案件開拓、単価交渉、契約、請求まで当社が担います。専門業務に専念いただける環境を整えます。",
    scene: "proxy" as const,
  },
];

export function TalentReasons() {
  return (
    <div className="relative isolate">
      <SoftBlobs flip />
      <div className="px-4">
        <TalentSectionTitle ja="セキュプロが選ばれる理由" />
      </div>

      <ol className="mt-12 space-y-10 md:mt-16 md:space-y-14">
        {reasons.map((r, i) => {
          const panelLeft = i % 2 === 1;
          return (
            <li
              key={r.no}
              className={`grid items-center ${panelLeft ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"}`}
            >
              {/* イラスト */}
              <Reveal
                variant="scale"
                className={`mx-auto w-full max-w-[22rem] px-6 sm:max-w-[26rem] lg:max-w-[30rem] ${panelLeft ? "lg:order-2" : ""}`}
              >
                <div className="animate-float-y [animation-duration:6s] motion-reduce:animate-none" style={{ animationDelay: `${i * -1.5}s` }}>
                  <TalentFlatIllust scene={r.scene} className="block w-full" />
                </div>
              </Reveal>

              {/* 白いパネル(画面の端まで) */}
              <Reveal
                variant={panelLeft ? "left" : "right"}
                className={`relative bg-white px-6 py-10 shadow-[0_30px_60px_-50px_rgba(0,0,0,0.3)] sm:px-10 md:py-14 lg:px-16 ${
                  panelLeft ? "lg:order-1 lg:pl-[max(4rem,calc((100vw-72rem)/2))]" : "lg:pr-[max(4rem,calc((100vw-72rem)/2))]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-[clamp(1.25rem,2.6vw,1.75rem)] font-black leading-[1.5] tracking-[0.08em] text-brand-500 [word-break:auto-phrase]">
                    <span className="sr-only">{r.no}. </span>
                    {r.title.split("、").map((seg, k, arr) => (
                      <span key={k} className="inline-block">
                        {seg}
                        {k < arr.length - 1 ? "、" : ""}
                      </span>
                    ))}
                  </h3>
                  <span
                    aria-hidden="true"
                    className={`${NUM_FONT} -mt-1 shrink-0 translate-y-3 text-[2.6rem] leading-none text-brand-500 opacity-0 transition-all delay-500 duration-700 group-data-[visible=true]/reveal:translate-y-0 group-data-[visible=true]/reveal:opacity-100 md:text-[3.25rem]`}
                  >
                    {r.no}
                  </span>
                </div>
                <p className="mt-5 max-w-2xl text-[15px] leading-[2.1] tracking-[0.06em] text-ink/80">{r.text}</p>
                {r.note ? <p className="mt-3 text-[12px] leading-relaxed text-ink/55">{r.note}</p> : null}
              </Reveal>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
