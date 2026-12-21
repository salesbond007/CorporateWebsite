"use client";

import { useEffect, useRef } from "react";

/**
 * コミュニティ参加者のカードを横一列に並べ、横スクロールできるようにする。
 * PCでは画面の右端まではみ出して並べ、続きがあることが分かるようにする。
 * 4秒ごとに1枚分ずつ自動で横にスライドし、最後まで行ったら先頭へ戻る。
 * マウスを乗せている間・操作中・矢印ボタンを押した直後は自動スライドを止める。
 * 動きを減らす設定の端末では自動スライドしない。
 */
export function MemberSlider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const paused = useRef(false);
  const lastManual = useRef(0);

  const step = (dir: 1 | -1) => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector("li");
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const w = card ? card.getBoundingClientRect().width + gap : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * w, behavior: "smooth" });
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      const el = ref.current;
      if (!el || paused.current || document.hidden) return;
      if (Date.now() - lastManual.current < 8000) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < 0 || r.top > window.innerHeight) return;
      if (el.scrollWidth <= el.clientWidth + 4) return;
      step(1);
    }, 4000);
    return () => window.clearInterval(id);
  }, []);

  const manual = (dir: 1 | -1) => {
    lastManual.current = Date.now();
    step(dir);
  };
  const hold = () => (paused.current = true);
  const release = () => {
    paused.current = false;
    lastManual.current = Date.now();
  };

  return (
    <div onMouseEnter={hold} onMouseLeave={release} onFocusCapture={hold} onBlurCapture={release}>
      <ul
        ref={ref}
        onTouchStart={hold}
        onTouchEnd={release}
        onWheel={() => (lastManual.current = Date.now())}
        className="mx-[calc(50%-50vw)] mt-12 flex snap-x snap-mandatory scroll-px-5 sm:scroll-px-[calc((100vw-640px)/2+1.5rem)] md:scroll-px-[calc((100vw-768px)/2+1.5rem)] lg:scroll-px-[calc((100vw-1024px)/2+2rem)] xl:scroll-px-[calc((100vw-1200px)/2+2rem)] gap-4 overflow-x-auto px-[calc(50vw-50%)] pb-4 [scrollbar-width:none] md:gap-5 [&::-webkit-scrollbar]:hidden [&>li:last-child]:snap-end"
      >
        {children}
      </ul>
      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          onClick={() => manual(-1)}
          aria-label="前の参加者へ"
          className="flex h-11 w-11 items-center justify-center border border-brand-500 bg-white text-brand-500 hover:bg-brand-500 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => manual(1)}
          aria-label="次の参加者へ"
          className="flex h-11 w-11 items-center justify-center border border-brand-500 bg-white text-brand-500 hover:bg-brand-500 hover:text-white"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
}
