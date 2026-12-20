"use client";

import { usePathname } from "next/navigation";

/** 独自のフッターを持つLP(セキュプロ 個人向け・法人向け)では、サイト共通のフッターを出さない */
export const OWN_FOOTER_LP = /\/services\/(ciso|security-talent|securitown)\/?$/;

export function HideOnLp({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (OWN_FOOTER_LP.test(pathname ?? "")) return null;
  return <>{children}</>;
}
