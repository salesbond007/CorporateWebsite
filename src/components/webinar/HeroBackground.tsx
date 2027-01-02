"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * ファーストビューの背景写真(ウェビナーと会場の様子)。4秒ごとに切り替える。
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
      {/* 白いもや。暗い写真でも読めるよう、文字の重なる左側(スマホは全体)を濃くする */}
      <div className={cn("absolute inset-0", haze === "light" ? "bg-white/[0.78] md:bg-transparent md:bg-gradient-to-r md:from-white/[0.92] md:via-white/[0.8] md:via-50% md:to-white/[0.3]" : "bg-white/[0.78] md:bg-white/[0.66]")} />
    </div>
  );
}
