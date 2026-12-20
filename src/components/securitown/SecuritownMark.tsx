/**
 * SecuriTownの仮のマーク(正式なロゴができるまでの置き場所)。
 * ワインレッドの正方形に、高さの違う3つの建物(=街)と、真ん中の建物の窓。
 */
export function SecuritownMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <rect width="40" height="40" fill="#7A1E35" />
      <rect x="7" y="19" width="8" height="14" fill="#FFFFFF" />
      <rect x="16.5" y="9" width="8" height="24" fill="#FFFFFF" />
      <rect x="26" y="15" width="7" height="18" fill="#FFFFFF" />
      <rect x="19" y="13" width="3" height="3" fill="#7A1E35" />
      <rect x="19" y="19" width="3" height="3" fill="#7A1E35" />
    </svg>
  );
}
