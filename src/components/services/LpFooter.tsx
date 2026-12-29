/*
 * セキュプロの各LP(個人向け・法人向け)で使う、簡素なフッター。
 * コーポレートサイトのフッターの代わりに置き、LP内の目次・もう一方のLP・運営会社だけを並べる。
 * LPの外へ出るリンクは、すべて別タブで開く。
 */

type Link = { href: string; label: string };

export function LpFooter({
  audience,
  links,
  cross,
  operatorHref,
}: {
  /** 「個人向け」「法人向け」 */
  audience: string;
  /** LP内のセクションへのリンク */
  links: Link[];
  /** もう一方のLPへのリンク(別タブ) */
  cross?: Link;
  /** 運営会社のページ(別タブ) */
  operatorHref: string;
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink/10 bg-white text-ink">
      <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 md:py-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <a href="#top" className="flex shrink-0 items-center gap-2 transition-colors hover:text-brand-500">
            <span className="text-xl font-black tracking-[0.04em]">セキュプロ</span>
            <span className="border border-brand-500 px-1.5 py-px text-[11px] font-bold text-brand-500">{audience}</span>
          </a>

          <nav aria-label="フッターメニュー">
            <ul className="flex flex-wrap gap-x-8 gap-y-3 text-sm font-bold">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition-colors hover:text-brand-500">
                    {l.label}
                  </a>
                </li>
              ))}
              {cross ? (
              <li>
                <a href={cross.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-500">
                  {cross.label}
                  <ExternalIcon />
                  <span className="sr-only">(新しいタブで開く)</span>
                </a>
              </li>
              ) : null}
              <li>
                <a href={operatorHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 transition-colors hover:text-brand-500">
                  運営会社
                  <ExternalIcon />
                  <span className="sr-only">(新しいタブで開く)</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-10 border-t border-ink/10 pt-6 text-xs tracking-[0.04em] text-ink/50">© {year} セキュプロ</p>
      </div>
    </footer>
  );
}

export function ExternalIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M5 2H2v8h8V7" />
      <path d="M7 1.5h3.5V5M10.5 1.5 5.5 6.5" />
    </svg>
  );
}
