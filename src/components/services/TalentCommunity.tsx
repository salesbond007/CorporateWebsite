import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { TalentSectionTitle } from "./TalentSectionTitle";

/*
 * セキュリティ人材LP「セキュプロコミュニティ」。
 * 飾りを減らし、イラスト・紹介文・「こんな方に」「活動内容」の表・参加ボタンだけで落ち着いて見せる。
 */

export function TalentCommunity({ joinHref }: { joinHref: string }) {
  const rows = [
    {
      label: "こんな方に",
      body: "フリーランスの方、これから独立したい方、セキュリティ人材として収入を上げたい方",
    },
    {
      label: "活動内容（例）",
      body: "交流会、情報交換会、独立の相談など。リアルでのマッチングの場もあります。",
    },
    { label: "参加費", body: "無料" },
  ];
  return (
    <div className="relative">
      <TalentSectionTitle en="COMMUNITY" ja="セキュプロコミュニティ" />

      <Reveal variant="up" className="mt-12 md:mt-16">
        <div className="grid bg-white shadow-[0_30px_70px_-50px_rgba(122,30,53,0.5)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
          {/* イラスト */}
          <div className="flex items-center justify-center bg-white p-6 sm:p-10">
            <Image
              src="/services/security-talent/community.webp"
              alt="セキュリティ人材が集まり、ノートパソコンを囲んで話し合っている様子のイラスト"
              width={1671}
              height={941}
              sizes="(min-width: 1024px) 36rem, 100vw"
              className="h-auto w-full"
            />
          </div>

          {/* 紹介文と表 */}
          <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:py-12 lg:px-12">
            <p className="text-[15px] leading-[2.1] tracking-[0.04em] text-ink/85 md:text-base [word-break:auto-phrase]">
              フリーランスの方や、これから独立したい方が集まるセキュリティ人材のコミュニティです。交流会や情報交換会なども行っています。
            </p>

            <dl className="mt-8 border-t border-dotted border-ink/25">
              {rows.map((r) => (
                <div
                  key={r.label}
                  className="grid gap-1 border-b border-dotted border-ink/25 py-4 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4"
                >
                  <dt className="text-[13px] font-bold tracking-[0.08em] text-brand-500">{r.label}</dt>
                  <dd className="text-[15px] leading-[1.9] text-ink/85 [word-break:auto-phrase]">{r.body}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8">
              <a
                href={joinHref}
                className="inline-flex w-full items-center justify-center gap-2 bg-brand-500 px-8 py-4 text-[15px] font-black text-white transition-colors hover:bg-brand-600 sm:w-auto sm:text-base"
              >
                コミュニティに参加する（無料）
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
