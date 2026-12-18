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
      className={`group fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 overflow-hidden bg-[linear-gradient(135deg,#E0577D,#A83B57_55%,#7A1E35)] py-3.5 pl-5 pr-4 text-[15px] font-black text-white shadow-[0_18px_40px_-12px_rgba(122,30,53,0.9),0_0_0_1px_rgba(255,255,255,0.25)] transition duration-500 hover:-translate-y-0.5 hover:shadow-[0_22px_44px_-10px_rgba(224,87,125,0.95)] md:bottom-6 md:right-6 md:py-4 md:pl-6 md:text-base ${
        hidden ? "pointer-events-none translate-y-6 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/3 animate-sheen bg-white/25" />
      <span className="relative flex h-2 w-2" aria-hidden="true">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-75" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
      </span>
      無料で登録する
      <span
        aria-hidden="true"
        className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-sm transition-transform group-hover:translate-x-0.5"
      >
        ↓
      </span>
    </a>
  );
}
