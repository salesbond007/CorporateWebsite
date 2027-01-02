"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { leadPurposes, selectLeadPurpose, type LeadPurpose } from "@/lib/leadPurpose";
import { cn } from "@/lib/cn";

type Item = { label: string; href: string };

/** ヘッダー右側の「資料をもらう」「出展について相談する」 */
function HeaderCta({ purpose, onSelect, className }: { purpose: LeadPurpose; onSelect?: () => void; className?: string }) {
  return (
    <a
      href="#contact"
      onClick={() => {
        selectLeadPurpose(purpose);
        onSelect?.();
      }}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap border-2 border-brand-500 font-black tracking-[0.04em]",
        purpose === "consult"
          ? "bg-brand-500 text-white hover:border-brand-600 hover:bg-brand-600"
          : "bg-white text-brand-500 hover:bg-brand-50",
        className,
      )}
    >
      {leadPurposes[purpose]}
    </a>
  );
}

/**
 * BONDオンラインカンファレンスLP専用のヘッダー。
 * サイト全体のメニューは出さず、ページ内の各セクションとフォームへだけ移動できるようにする。
 */
export function WebinarHeader({ name, items }: { name: string; items: Item[] }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white">
      <div className="mx-auto flex h-16 max-w-[1360px] items-center gap-4 px-5 md:h-20 md:px-8">
        <a href="#top" onClick={close} className="flex shrink-0 items-center gap-2.5 md:gap-3">
          <Image src="/logo-square.png" alt="セールスボンド株式会社" width={2048} height={2048} priority sizes="48px" className="h-10 w-10 shrink-0 md:h-12 md:w-12" />
          <span className="whitespace-nowrap text-[clamp(0.7rem,3.6vw,1rem)] font-black tracking-[0.02em] text-ink md:text-lg xl:text-base min-[1400px]:text-lg">{name}</span>
        </a>

        <nav aria-label="ページ内" className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-4 min-[1400px]:gap-6">
            {items.map((it) => (
              <li key={it.href}>
                <a href={it.href} className="hover-underline whitespace-nowrap text-sm font-bold text-ink hover:text-brand-600 min-[1400px]:text-[15px] min-[1400px]:tracking-[0.04em]">
                  {it.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2.5 xl:ml-2">
          <HeaderCta purpose="document" className="hidden h-12 px-4 text-sm md:inline-flex min-[1400px]:px-5 min-[1400px]:text-[15px]" />
          <HeaderCta purpose="consult" className="hidden h-12 px-4 text-sm md:inline-flex min-[1400px]:px-5 min-[1400px]:text-[15px]" />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="lp-menu"
            aria-label={open ? "メニューを閉じる" : "メニューを開く"}
            onClick={() => setOpen((v) => !v)}
            className="relative grid h-11 w-11 shrink-0 place-items-center text-ink xl:hidden"
          >
            <span aria-hidden="true" className={cn("absolute h-0.5 w-6 bg-current transition-transform", open ? "rotate-45" : "-translate-y-2")} />
            <span aria-hidden="true" className={cn("absolute h-0.5 w-6 bg-current transition-opacity", open && "opacity-0")} />
            <span aria-hidden="true" className={cn("absolute h-0.5 w-6 bg-current transition-transform", open ? "-rotate-45" : "translate-y-2")} />
          </button>
        </div>
      </div>

      {open ? (
        <nav id="lp-menu" aria-label="ページ内" className="absolute inset-x-0 top-full max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-ink/10 bg-white px-5 pb-7 shadow-card md:px-8 xl:hidden">
          <ul>
            {items.map((it) => (
              <li key={it.href} className="border-b border-ink/10">
                <a href={it.href} onClick={close} className="block py-4 text-base font-bold tracking-[0.04em] text-ink">
                  {it.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 grid gap-3 md:hidden">
            <HeaderCta purpose="consult" onSelect={close} className="h-14 text-base" />
            <HeaderCta purpose="document" onSelect={close} className="h-14 text-base" />
          </div>
        </nav>
      ) : null}
    </header>
  );
}
