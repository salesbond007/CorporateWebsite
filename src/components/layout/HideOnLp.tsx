"use client";

import { usePathname } from "next/navigation";

/** 独自のフッターを持つLP(セキュプロ・SecuriTown)では、サイト共通のフッターを出さない */
export const OWN_FOOTER_LP = /\/services\/(ciso|securitown)\/?$/;

export function HideOnLp({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (OWN_FOOTER_LP.test(pathname ?? "")) return null;
  return <>{children}</>;
}
