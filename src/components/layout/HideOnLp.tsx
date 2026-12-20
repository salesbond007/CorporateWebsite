"use client";

import { usePathname } from "next/navigation";

/** 独自のフッターを持つLP(（削除済み）)では、サイト共通のフッターを出さない */
export const OWN_FOOTER_LP = /\/services\/(ciso|security-talent|securitown)\/?$/;

export function HideOnLp({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (OWN_FOOTER_LP.test(pathname ?? "")) return null;
  return <>{children}</>;
}
