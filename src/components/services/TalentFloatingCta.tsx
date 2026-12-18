"use client";

import { useEffect, useState } from "react";

/**
 * 画面右下に常に出る「無料で登録する」ボタン。
 * 登録フォームや、ファーストビューの登録ボタンが画面に入っている間だけ、重ならないように隠す。
 */
export function TalentFloatingCta({
  targetId,
  hideWhileVisibleId,
}: {
  targetId: string;
  hideWhileVisibleId?: string;
}) {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    const els = [targetId, hideWhileVisibleId]
      .map((id) => (id ? document.getElementById(id) : null))
      .filter((el): el is HTMLElement => el !== null);
    if (els.length === 0) {
      setHidden(false);
      return;
    }
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setHidden(visible.size > 0);
      },
      { rootMargin: "0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [targetId, hideWhileVisibleId]);

  return (
    <a
      href={`#${targetId}`}
      aria-hidden={hidden}
      tabIndex={hidden ? -1 : undefined}
      className={`fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 bg-brand-500 py-3.5 pl-5 pr-4 text-[15px] font-black text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.35)] transition-[opacity,background-color] duration-300 hover:bg-brand-600 md:bottom-6 md:right-6 md:py-4 md:pl-6 md:text-base ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      無料で登録する
      <span
        aria-hidden="true"
        className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-sm"
      >
        ↓
      </span>
    </a>
  );
}
