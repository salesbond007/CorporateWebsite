import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { ExternalIcon } from "@/components/services/LpFooter";
import { localePath } from "@/i18n/path";
import { communityCategory, vendorCategory, serviceCategories, site, talentLpPath } from "@/lib/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary";

type Props = {
  locale: Locale;
  dict: Dictionary;
};

type FooterLink = { label: string; href: string };

/**
 * サイト共通のフッター。ワインレッドを地に、白の文字で
 * CORPORATE / SERVICE の2列と、個人の方(セキュリティ人材)向けの入口を並べる。
 */
export function Footer({ locale, dict }: Props) {
  const year = new Date().getFullYear();
  const home = localePath("/", locale);

  const corporate: FooterLink[] = [
    { label: dict.nav.top, href: home },
    { label: dict.nav.about, href: `${home}#about` },
    { label: "サービス", href: localePath("/services", locale) },
    { label: "会社概要", href: localePath("/company", locale) },
    { label: dict.nav.news, href: localePath("/news", locale) },
    { label: dict.nav.contact, href: localePath("/contact", locale) },
  ];

  const service: FooterLink[] = [communityCategory, ...serviceCategories.flatMap((c) => c.services), vendorCategory]
    .flatMap((s) => s.children ?? [s])
    .map((s) => ({
      label: s.comingSoon ? `${s.title}（準備中）` : s.title,
      href: s.href ? localePath(s.href, locale) : `${localePath("/services", locale)}#${s.slug}`,
    }));

  const legal: FooterLink[] = [
    { href: localePath("/privacy", locale), label: locale === "ja" ? "プライバシーポリシー" : "Privacy Policy" },
    { href: localePath("/terms", locale), label: locale === "ja" ? "利用規約" : "Terms of Service" },
  ];

  const head = "text-[clamp(1.25rem,2vw,1.5rem)] font-black tracking-[0.06em] text-white";
  const link =
    "inline-flex items-center gap-2 text-[15px] tracking-[0.06em] text-white/80 transition-colors hover:text-white";

  return (
    <footer className="bg-brand-500 text-white">
      <Container className="pb-10 pt-16 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* 会社情報 */}
          <div className="lg:col-span-4">
            <Link href={home} className="inline-flex items-center gap-3" aria-label={dict.site.name}>
              <span className="grid h-11 w-11 place-items-center overflow-hidden bg-white">
                <Image src="/logo-square.png" alt="" width={44} height={44} className="h-full w-full object-contain" />
              </span>
              <span className="whitespace-nowrap text-lg font-bold tracking-[0.06em]">{site.legalName}</span>
            </Link>
            <address className="mt-8 not-italic text-[15px] leading-[1.9] tracking-[0.04em] text-white/80">
              〒{site.address.postalCode}
              <br />
              東京都新宿区西新宿3-3-13
              <br />
              西新宿水間ビル2F
            </address>
            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              {site.media.map((m) => (
                <li key={m.url}>
                  <a href={m.url} target="_blank" rel="noopener noreferrer" className={link}>
                    {m.name}
                    <ExternalIcon className="h-3 w-3" />
                    <span className="sr-only">(新しいタブで開く)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* リンク */}
          <nav aria-label="フッター" className="grid gap-12 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className={head}>CORPORATE</p>
              <ul className="mt-6 space-y-4">
                {corporate.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={head}>SERVICE</p>
              <ul className="mt-6 space-y-4">
                {service.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          {/* 個人の方の入口 */}
          <div className="lg:col-span-3">
            <p className={head}>FOR PROFESSIONALS</p>
            <p className="mt-6 text-[14px] leading-[1.9] tracking-[0.04em] text-white/80">
              セキュリティ人材の方へ、案件のご紹介を行っています。
            </p>
            <a
              href={localePath(talentLpPath, locale)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex h-16 items-center justify-between gap-3 bg-white px-6 text-[15px] font-bold tracking-[0.04em] text-ink transition-colors hover:bg-ink hover:text-white"
            >
              個人の方（セキュリティ人材）はこちら
              <ExternalIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="sr-only">(新しいタブで開く)</span>
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse gap-4 border-t border-white/25 pt-7 text-sm tracking-[0.04em] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {dict.site.name}. {dict.footer.rights}
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2">
            {legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
