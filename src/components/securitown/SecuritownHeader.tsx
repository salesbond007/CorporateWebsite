"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import Image from "next/image";

type Item = { href: string; label: string };

/**
 * SecuriTown LPのヘッダー: 文字ロゴとページ内リンク。
 * スマホではメニューを折りたたみ、ボタンで開閉する。
 */
export function SecuritownHeader({ items }: { items: Item[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/95 text-ink backdrop-blur">
      <div className="container flex h-14 items-center gap-6 md:h-16">
        <a href="#top" className="flex shrink-0 items-center gap-2.5 text-xl font-black tracking-[0.02em] md:text-[1.45rem]">
          <Image src="/logo-square.png" alt="" width={72} height={72} priority className="h-8 w-8 md:h-9 md:w-9" />
          <span>
            Securi<span className="text-brand-500">Town</span>
          </span>
        </a>

        <nav aria-label="ページ内メニュー" className="ml-auto hidden md:block">
          <ul className="flex items-center gap-1 lg:gap-3">
            {items.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="block px-3 py-2 text-sm font-bold text-ink/75 transition-colors hover:text-brand-500"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="securitown-menu"
          className="ml-auto grid h-10 w-10 place-items-center border border-ink/15 md:hidden"
        >
          <span className="sr-only">{open ? "メニューを閉じる" : "メニューを開く"}</span>
          <span aria-hidden="true" className="relative block h-3.5 w-5">
            <span className={cn("absolute left-0 top-0 h-0.5 w-full bg-ink transition-transform", open && "translate-y-[6px] rotate-45")} />
            <span className={cn("absolute left-0 top-[6px] h-0.5 w-full bg-ink transition-opacity", open && "opacity-0")} />
            <span className={cn("absolute left-0 top-[12px] h-0.5 w-full bg-ink transition-transform", open && "-translate-y-[6px] -rotate-45")} />
          </span>
        </button>
      </div>

      <nav
        id="securitown-menu"
        aria-label="ページ内メニュー"
        hidden={!open}
        className="border-t border-ink/10 bg-white md:hidden"
      >
        <ul className="container py-2">
          {items.map((n) => (
            <li key={n.href} className="border-b border-ink/5 last:border-b-0">
              <a
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 text-[15px] font-bold"
              >
                {n.label}
                <span aria-hidden="true" className="text-brand-500">→</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
