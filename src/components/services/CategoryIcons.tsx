/** サービスの事業(ジャンル)ごとの線のアイコン。人は顔を描かない。 */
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

/** セキュリティ: 盾とチェック */
export function IconSecurity({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M32 6l20 7v15c0 14-8.5 23-20 29C20.5 51 12 42 12 28V13z" {...line} />
      <path d="M23 31l6 6 12-13" {...line} />
    </svg>
  );
}

/** AI/セキュリティ企業向け: 画面と上向きの矢印(ウェビナーで広がる) */
export function IconVendor({ className }: P) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect x="6" y="12" width="52" height="34" {...line} />
      <path d="M24 56h16M32 46v10" {...line} />
      <path d="M16 37l10-9 7 6 13-13" {...line} />
      <path d="M39 21h7v7" {...line} />
    </svg>
  );
}

export const categoryIcons: Record<string, (p: P) => JSX.Element> = {
  community: IconCommunity,
  "ai-security": IconSecurity,
  "for-vendors": IconVendor,
};

/**
 * 事業名を、意味の切れ目でだけ改行されるように分けて出す。
 * 「AI/セキュリティ企業向け事業」が「AI/」で切れないよう、「企業」の後ろで区切る。
 */
export function CategoryTitle({ text }: { text: string }) {
  const parts = text.split(/(?<=企業)/);
  return (
    <>
      {parts.map((p) => (
        <span key={p} className="inline-block">
          {p}
        </span>
      ))}
    </>
  );
}
