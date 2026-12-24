"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * ファーストビューの背景写真(ウェビナーと会場のセミナー)。4秒ごとに切り替える。
 * 写真は内容が読み取れないよう、あらかじめぼかしてある(public/photos/webinar)。
 * その上に白いもやを重ね、文字を読みやすくする。動きを減らす設定の端末では切り替えない。
 */
const slides = ["/photos/webinar/hero-1.webp", "/photos/webinar/hero-2.webp"];

export function HeroBackground({ haze = "light" }: { haze?: "light" | "strong" }) {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % slides.length), 4000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
      {slides.map((src, n) => (
        <Image
          key={src}
          src={src}
          alt=""
          fill
          priority={n === 0}
          sizes="100vw"
          className={cn(
            "scale-105 object-cover transition-opacity duration-1000 ease-out",
            n === i ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      {/* 白いもや。スマホは文字が写真に重なるので濃くする */}
      <div className={cn("absolute inset-0", haze === "light" ? "bg-white/[0.68] md:bg-white/[0.42]" : "bg-white/[0.78] md:bg-white/[0.66]")} />
    </div>
  );
}
