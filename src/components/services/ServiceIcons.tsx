/** サービスごとの線のアイコン。人は顔を描かない。 */
type P = { className?: string };
const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "square", strokeLinejoin: "miter" } as const;

/** コミュニティ: つながる3人 */
export function IconCommunity({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="17" r="6" {...line} />
      <path d="M22 34c0-6 4.5-9 10-9s10 3 10 9" {...line} />
      <circle cx="14" cy="38" r="5" {...line} />
      <path d="M5 54c0-5 4-8 9-8s9 3 9 8" {...line} />
      <circle cx="50" cy="38" r="5" {...line} />
      <path d="M41 54c0-5 4-8 9-8s9 3 9 8" {...line} />
      <path d="M22 30l-5 4M42 30l5 4" {...line} strokeDasharray="2 3" />
    </svg>
  );
}

/** BOND EXPO: 画面と上向きの矢印(ウェビナーで広がる) */
export function IconWebinar({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="12" width="52" height="34" {...line} />
      <path d="M24 56h16M32 46v10" {...line} />
      <path d="M16 37l10-9 7 6 13-13" {...line} />
      <path d="M39 21h7v7" {...line} />
    </svg>
  );
}

/** アポコミ: 受話器(新規アポイント) */
export function IconInsideSales({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M12 10h12l5 13-7 5c3 7 7 11 14 14l5-7 13 5v12c-24 4-46-18-42-42z" {...line} />
      <path d="M38 10c9 1 15 7 16 16M38 19c4 1 6 3 7 7" {...line} />
    </svg>
  );
}

export const serviceIcons: Record<string, (p: P) => JSX.Element> = {
  webinar: IconWebinar,
  apokomi: IconInsideSales,
  securitown: IconCommunity,
};

/** 「サービス名｜種別」を、サービス名と小さめの種別の2段に分けて出す。 */
export function ServiceTitle({ text }: { text: string }) {
  const [name, kind] = text.split("｜");
  return (
    <>
      <span className="block">{name}</span>
      {kind ? <span className="mt-1 block text-[0.68em] font-bold opacity-75">{kind}</span> : null}
    </>
  );
}
