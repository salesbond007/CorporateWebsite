"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

/**
 * ファーストビューの背景写真。2秒ごとに次の写真へ切り替える。
 * 写真は、写っている内容が読み取れないよう、あらかじめぼかしてある(public/photos/securitown)。
 * 動きを減らす設定の端末では切り替えない。
 */
const slides = ["/photos/securitown/hero-1.webp", "/photos/securitown/hero-2.webp", "/photos/securitown/hero-3.webp"];

export function HeroSlides() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % slides.length), 2000);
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
            "scale-105 object-cover transition-opacity duration-700 ease-out",
            n === i ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      {/* 文字を読みやすくする白い膜 */}
      <div className="absolute inset-0 bg-white/60" />
    </div>
  );
}
