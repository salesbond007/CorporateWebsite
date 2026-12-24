"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Logo } from "./Logo";
import { SiteMenu } from "./SiteMenu";
import { localePath } from "@/i18n/path";
import { advisoryCategory, communityCategory, eventCategory, navigation, navHref, serviceCategories, talentLpPath } from "@/lib/site";
import { ExternalIcon } from "@/components/services/LpFooter";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

export function Header({ locale, dict }: Props) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const pathname = usePathname();

  // 各サービスのLPでは独自の目次ナビゲーションを使うため、サイトのヘッダーは出さない
  if (
    /\/services\/(apokomi|web-security|ciso|advisory|security-talent|securitown)\/?$/.test(
      pathname ?? "",
    )
  )
    return null;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-ink-line/60"
          : "bg-transparent border-b border-transparent",
      )}
    >
      <div className="container flex h-16 md:h-20 items-center justify-between gap-6">
        <Logo locale={locale} dict={dict} />

        <nav
          className="ml-auto mr-2 hidden lg:flex items-center gap-7 xl:gap-9"
          aria-label="メイン"
        >
          {navigation
            .filter((item) => item.key !== "contact")
            .map((item) =>
              item.key === "services" ? (
                <ServicesDropdown
                  key={item.key}
                  label={dict.nav.services}
                  href={navHref(item, locale)}
                  items={[
                    { ...serviceCategories[0].services[0], anchor: "security" },
                    { ...advisoryCategory, anchor: "advisory-business" },
                    { ...communityCategory, anchor: "community" },
                    { ...eventCategory, anchor: "event" },
                  ].map((sv) => ({
                    label: sv.title,
                    href: `${localePath("/services", locale)}#${sv.anchor}`,
                    children: (sv.children ?? []).map((ch) => ({
                      label: ch.title,
                      href: ch.href
                        ? localePath(ch.href, locale)
                        : `${localePath("/services", locale)}#${ch.slug}`,
                    })),
                  }))}
                />
              ) : (
                <Link
                  key={item.key}
                  href={navHref(item, locale)}
                  className="hover-underline text-base font-medium tracking-[0.12em] text-ink hover:text-brand-600"
                >
                  {dict.nav[item.key]}
                </Link>
              ),
            )}
        </nav>

        <div className="flex items-center gap-3 md:gap-5 lg:gap-8">
          <a
            href={localePath(talentLpPath, locale)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 items-center gap-1.5 whitespace-nowrap border border-ink/25 px-4 text-[13px] font-bold tracking-[0.04em] text-ink transition-colors hover:border-brand-500 hover:text-brand-500 md:inline-flex"
          >
            個人の方<span className="hidden xl:inline">（セキュリティ人材）</span>はこちら
            <ExternalIcon className="h-3 w-3" />
            <span className="sr-only">(新しいタブで開く)</span>
          </a>
          <Button
            href={localePath("/contact", locale)}
            size="md"
            className="hidden md:inline-flex !px-8 text-[15px] !font-bold tracking-[0.1em] shadow-[0_8px_24px_-8px_rgba(122,30,53,0.6)]"
          >
            {dict.nav.contact}
          </Button>
          <SiteMenu locale={locale} dict={dict} />
        </div>
      </div>
    </header>
  );
}

/**
 * 「サービス」: ホバー(またはキーボードフォーカス)で下にサービス一覧が開く。
 * ラベル自体はサービス一覧ページへのリンク。
 */
function ServicesDropdown({
  label,
  href,
  items,
}: {
  label: string;
  href: string;
  items: {
    label: string;
    href: string;
    children?: { label: string; href: string }[];
  }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href={href}
        aria-haspopup="true"
        aria-expanded={open}
        className={cn(
          "relative inline-flex items-center gap-2 text-base font-medium tracking-[0.12em] text-ink transition-colors hover:text-brand-600",
          // 開いている間はラベル下に線を表示
          "after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-full after:origin-left after:bg-ink after:transition-transform after:duration-300",
          open ? "after:scale-x-100" : "after:scale-x-0",
        )}
      >
        {label}
        <CircleChevron direction="down" open={open} />
      </Link>

      <div
        className={cn(
          "absolute left-0 top-full pt-5 transition-all duration-200",
          open
            ? "visible translate-y-0 opacity-100"
            : "invisible -translate-y-1 opacity-0",
        )}
      >
        <ul className="min-w-[19rem] border border-ink-line bg-white py-3 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.25)]">
          {items.map((it, gi) => (
            <li
              key={it.href}
              className={cn(gi > 0 && "mt-2 border-t border-ink-line pt-2")}
            >
              <Link
                href={it.href}
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 whitespace-nowrap px-5 py-2.5 text-[15px] font-bold tracking-[0.06em] text-ink transition-colors hover:bg-brand-50/60 hover:text-brand-600"
              >
                <CircleChevron direction="right" />
                {it.label}
              </Link>
              {it.children?.length ? (
                <ul className="pb-1">
                  {it.children.map((ch) => (
                    <li key={ch.href}>
                      <Link
                        href={ch.href}
                        onClick={() => setOpen(false)}
                        className="ml-8 flex items-center gap-2 whitespace-nowrap border-l border-brand-500/30 py-2 pl-4 pr-5 text-sm font-medium text-ink-soft transition-colors hover:text-brand-600"
                      >
                        <span aria-hidden="true" className="text-brand-500">
                          └
                        </span>
                        {ch.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CircleChevron({
  direction,
  open,
}: {
  direction: "down" | "right";
  open?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full border border-brand-500/50 text-brand-500 transition-transform duration-300",
        direction === "down" && open && "rotate-180",
      )}
    >
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
        <path
          d={
            direction === "down"
              ? "M1.5 3l2.5 2.5L6.5 3"
              : "M3 1.5l2.5 2.5L3 6.5"
          }
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
