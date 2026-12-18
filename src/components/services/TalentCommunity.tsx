import Image from "next/image";

/*
 * セキュリティ人材LP「セキュプロコミュニティ」。
 * やわらかい明るいパネルの中に、説明・おすすめ・内容(例)・参加ボタンと、イラストを置く。
 */

type ActivityIcon = "cheers" | "chat" | "compass";

function ActivityGlyph({ name }: { name: ActivityIcon }) {
  const p = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
      {name === "cheers" ? (
        <g {...p}>
          <path d="M5 4h5l-.5 6a2 2 0 0 1-4 0zM14 4h5l-.5 6a2 2 0 0 1-4 0z" />
          <path d="M7.5 12v7M16.5 12v7M5.5 19h4M14.5 19h4" />
        </g>
      ) : name === "chat" ? (
        <g {...p}>
          <path d="M4 5h11a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z" />
          <path d="M19 9h1a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-1v3l-4-3h-3" />
        </g>
      ) : (
        <g {...p}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" />
        </g>
      )}
    </svg>
  );
}

/** コミュニティのイラスト(白い額に入れて、吹き出しを浮かべる) */
function CommunityIllust() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div
        aria-hidden="true"
        className="absolute -inset-5 -z-10 bg-[radial-gradient(closest-side,rgba(242,139,166,0.35),transparent)] blur-2xl"
      />
      <div className="group relative overflow-hidden bg-white p-2 shadow-[0_30px_60px_-34px_rgba(122,30,53,0.55)] ring-1 ring-brand-100 sm:p-3">
        <Image
          src="/services/security-talent/community.webp"
          alt="セキュリティ人材が集まり、ノートパソコンを囲んで話し合っている様子のイラスト"
          width={1671}
          height={941}
          sizes="(min-width: 1024px) 36rem, 100vw"
          className="h-auto w-full transition duration-700 group-hover:scale-[1.03]"
        />
      </div>
      {/* 吹き出し */}
      <span className="absolute -top-4 left-4 animate-float-y bg-white px-3 py-1.5 text-[12px] font-bold text-brand-500 shadow-lg ring-1 ring-brand-100 [animation-delay:-1s] sm:left-8">
        独立したいんです
      </span>
      <span className="absolute -bottom-4 right-4 animate-float-y bg-[linear-gradient(135deg,#E0577D,#A83B57)] px-3 py-1.5 text-[12px] font-bold text-white shadow-lg sm:right-8">
        この案件、一緒にどう？
      </span>
    </div>
  );
}

export function TalentCommunity({ joinHref }: { joinHref: string }) {
  const activities: { icon: ActivityIcon; label: string }[] = [
    { icon: "cheers", label: "交流会" },
    { icon: "chat", label: "情報交換会" },
    { icon: "compass", label: "独立の相談" },
  ];
  const targets = ["フリーランスの方", "これから独立したい方", "セキュリティ人材として収入を上げたい方"];
  return (
    <div className="relative isolate overflow-hidden bg-[linear-gradient(160deg,#FFFFFF_0%,#FFF6F8_45%,#FCEBF0_100%)] px-5 py-12 shadow-[0_40px_90px_-50px_rgba(122,30,53,0.45)] ring-1 ring-brand-100 sm:px-10 md:px-14 md:py-16">
      {/* やわらかい飾り */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 -z-10 h-80 w-80 animate-blob rounded-full bg-[#F7D3DD] opacity-70 blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 -z-10 h-80 w-80 animate-blob rounded-full bg-[#FBE3D9] opacity-80 blur-[90px] [animation-delay:-8s]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(rgba(168,59,87,0.12)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_70%)]" />

      <div className="grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-8">
        {/* 見出しと説明 */}
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-1.5 bg-[linear-gradient(135deg,#E0577D,#A83B57)] px-4 py-1.5 text-sm font-black text-white shadow-[0_10px_24px_-12px_rgba(168,59,87,0.9)]">
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <path d="M12 2l2.4 6.6L21 9.5l-5.2 4.3 1.7 6.7L12 16.8l-5.5 3.7 1.7-6.7L3 9.5l6.6-.9z" fill="currentColor" />
            </svg>
            参加無料
          </p>
          <p className="mt-6 text-[11px] tracking-[0.22em] text-brand-400 [font-family:var(--font-lp-mono),ui-monospace,monospace]">
            [06] ── COMMUNITY
          </p>
          <h2 className="mt-2 text-[clamp(1.75rem,4vw,2.6rem)] font-black leading-[1.3] tracking-[0.02em] text-ink">
            <span className="text-brand-500">セキュプロ</span>
            <br className="sm:hidden" />
            コミュニティ
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-[15px] leading-[2] text-ink/75 md:text-base lg:mx-0 [word-break:auto-phrase]">
            フリーランスの方や、これから独立したい方が集まるセキュリティ人材のコミュニティです。交流会や情報交換会なども行っています。
          </p>
        </div>

        {/* イラスト */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
          <CommunityIllust />
        </div>

        {/* おすすめ・内容・ボタン */}
        <div className="mx-auto w-full max-w-xl lg:mx-0">
          <p className="text-center text-[12px] font-bold tracking-[0.15em] text-ink/50 lg:text-left">こんな方におすすめ</p>
          <ul className="mt-3 space-y-2">
            {targets.map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 bg-white px-4 py-3 text-[14px] font-black text-ink ring-1 ring-brand-100 transition duration-300 hover:translate-x-1 hover:ring-brand-300 sm:text-[15px]"
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[linear-gradient(135deg,#F28BA6,#A83B57)]">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M5 12.5l4.5 4.5L19 7.5" />
                  </svg>
                </span>
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex items-center justify-center gap-3 lg:justify-start">
            <span className="h-px flex-1 bg-brand-100 lg:hidden" />
            <p className="inline-flex items-center gap-2 text-[15px] font-black text-brand-500">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-50 text-brand-500 ring-1 ring-brand-100">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 11l4-4 3 1 2-1.5L17 7l4 4" />
                  <path d="M7 7l-1 6 5 5c.8.8 2 .8 2.6 0l4.4-4.4c.7-.7.7-1.8 0-2.5L14 8" />
                </svg>
              </span>
              リアルでのマッチングの場も
            </p>
            <span className="h-px flex-1 bg-brand-100 lg:hidden" />
          </div>

          <p className="mt-6 text-center text-[12px] font-bold tracking-[0.15em] text-ink/50 lg:text-left">内容（例）</p>
          <ul className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
            {activities.map((a) => (
              <li
                key={a.label}
                className="flex flex-col items-center gap-2 bg-white px-1 py-4 text-brand-500 ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:ring-brand-300 sm:flex-row sm:justify-center sm:px-3"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-50">
                  <ActivityGlyph name={a.icon} />
                </span>
                <span className="text-[12px] font-black text-ink sm:text-sm">{a.label}</span>
              </li>
            ))}
          </ul>

          <div className="mt-8 text-center lg:text-left">
            <a
              href={joinHref}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden whitespace-nowrap bg-[linear-gradient(135deg,#E0577D,#A83B57_55%,#7A1E35)] px-5 py-4 text-[15px] font-black text-white shadow-[0_16px_34px_-14px_rgba(168,59,87,0.9)] transition hover:-translate-y-0.5 sm:w-auto sm:px-8 sm:text-base"
            >
              <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-sheen bg-white/25" />
              コミュニティに参加する（無料）
              <span
                aria-hidden="true"
                className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-sm text-white transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
