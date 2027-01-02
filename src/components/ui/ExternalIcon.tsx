/** 別タブで開くリンクに付ける、小さなアイコン */
export function ExternalIcon({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 12 12" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M5 2H2v8h8V7" />
      <path d="M7 1.5h3.5V5M10.5 1.5 5.5 6.5" />
    </svg>
  );
}
