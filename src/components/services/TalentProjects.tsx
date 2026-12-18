"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/*
 * セキュリティ人材LP「プロジェクト」。案件の例をカードで並べ、3秒ごとに横へ送る。
 * 中央のカードを主役にして、左右のカードを少しのぞかせる。単価・内容はいずれも例。
 */

type Project = {
  no: string;
  title: string;
  desc: string;
  role: "コンサルタント" | "エンジニア";
  price: string;
  unit: string;
  workload: string;
  style: string;
};

const projects: Project[] = [
  { no: "01", title: "セキュリティ顧問・スポット相談", desc: "方針や対策の相談、判断の助言", role: "コンサルタント", price: "〜1万円", unit: "／1時間", workload: "スポット（1時間〜）", style: "オンライン" },
  { no: "02", title: "社外CISO", desc: "経営層への報告、方針決定、体制構築の責任者", role: "コンサルタント", price: "〜80万円", unit: "／月", workload: "週1〜2日", style: "一部訪問あり" },
  { no: "03", title: "セキュリティ戦略・中期計画の策定", desc: "現状評価、ロードマップの策定", role: "コンサルタント", price: "〜100万円", unit: "／月", workload: "週2〜3日", style: "リモート中心" },
  { no: "04", title: "情報セキュリティ規程の整備", desc: "基本方針・規程・手順書の作成と見直し", role: "コンサルタント", price: "〜40万円", unit: "／月", workload: "週1日〜", style: "リモート" },
  { no: "05", title: "ISMS・Pマーク・SCS評価の取得支援", desc: "規程整備、内部監査、審査対応", role: "コンサルタント", price: "〜70万円", unit: "／月", workload: "週1〜2日", style: "一部訪問あり" },
  { no: "06", title: "リスクアセスメント・委託先管理", desc: "リスク評価、委託先・取引先のセキュリティ評価", role: "コンサルタント", price: "〜100万円", unit: "／月", workload: "週2〜3日", style: "リモート中心" },
  { no: "07", title: "インシデント対応・フォレンジック", desc: "初動対応、原因調査、再発防止策", role: "エンジニア", price: "〜8万円", unit: "／1日", workload: "スポット・短期", style: "状況により訪問" },
  { no: "08", title: "脆弱性診断・ペネトレーションテスト", desc: "Web・ネットワークの診断と報告書の作成", role: "エンジニア", price: "〜150万円", unit: "（月額換算）", workload: "スポット（2〜4週間）", style: "リモート" },
  { no: "09", title: "クラウドセキュリティの設計・構築", desc: "AWS・Azure・Google Cloudの設定と権限管理の設計", role: "エンジニア", price: "〜140万円", unit: "／月", workload: "週4〜5日", style: "リモート" },
  { no: "10", title: "SOC運用・SIEM構築", desc: "監視、アラート対応、検知ルールの改善", role: "エンジニア", price: "〜110万円", unit: "／月", workload: "週5日（フルタイム）", style: "リモート中心" },
];

const N = projects.length;
const INTERVAL = 3000;
/* 無限ループのため 3 周分並べ、真ん中の周を基準にする */
const loop = [...projects, ...projects, ...projects];

function RowIcon({ name }: { name: "clock" | "pin" }) {
  return (
    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-brand-500/40 text-brand-500">
      {name === "clock" ? (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
          <path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.8" r="2.3" />
        </svg>
      )}
    </span>
  );
}

function ProjectCard({ p, active }: { p: Project; active: boolean }) {
  return (
    <article
      className={`flex h-full flex-col border border-ink/10 bg-white px-6 py-7 transition-[opacity,box-shadow] duration-500 sm:px-9 sm:py-8 ${
        active ? "opacity-100 shadow-[0_30px_60px_-40px_rgba(122,30,53,0.45)]" : "opacity-55"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-[0.1em]">
        <span className="bg-brand-500 px-3 py-1 text-white">案件例 {p.no}</span>
        <span className="border border-ink/25 px-3 py-[3px] text-ink/70">{p.role}</span>
      </div>

      <h3 className="mt-5 border-l-[3px] border-brand-500 pl-3 text-[clamp(1rem,2vw,1.15rem)] font-black leading-[1.6] tracking-[0.06em] text-ink">
        {p.title}
      </h3>

      <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
        <span aria-hidden="true" className="grid h-8 w-8 translate-y-1 place-items-center self-center rounded-full border-2 border-brand-500/70 text-[13px] font-black text-brand-500">
          ¥
        </span>
        <span className="text-[clamp(1.6rem,3.6vw,2.1rem)] font-black leading-none tracking-[0.02em] text-brand-500">{p.price}</span>
        <span className="text-[14px] font-bold text-ink/80">{p.unit}</span>
      </p>

      <hr className="my-5 border-0 border-t border-dashed border-ink/25" />

      <ul className="space-y-2.5 text-[14px] font-bold tracking-[0.04em] text-ink/85">
        <li className="flex items-center gap-3">
          <RowIcon name="clock" />
          <span className="sr-only">稼働：</span>
          {p.workload}
        </li>
        <li className="flex items-center gap-3">
          <RowIcon name="pin" />
          <span className="sr-only">働き方：</span>
          {p.style}
        </li>
      </ul>

      <p className="mt-6 text-[14px] font-black tracking-[0.1em] text-ink">業務内容</p>
      <p className="mt-2 flex-1 bg-[#F4F1F2] px-5 py-4 text-[13.5px] leading-[1.9] tracking-[0.04em] text-ink/75">・{p.desc}</p>
    </article>
  );
}

export function TalentProjects() {
  const [idx, setIdx] = useState(N);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback((next: number) => {
    setAnimate(true);
    setIdx(next);
  }, []);

  /* 3秒ごとに次へ */
  useEffect(() => {
    if (paused || reduced) return;
    const t = window.setTimeout(() => go(idx + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [idx, paused, reduced, go]);

  /* 端の周に入ったら、見た目を変えずに真ん中の周へ戻す */
  const onTransitionEnd = (e: React.TransitionEvent) => {
    if (e.target !== trackRef.current) return;
    if (idx >= 2 * N || idx < N) {
      setAnimate(false);
      setIdx(((idx % N) + N) % N + N);
    }
  };

  useEffect(() => {
    if (animate) return;
    const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
    return () => cancelAnimationFrame(r);
  }, [animate]);

  const current = ((idx % N) + N) % N;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="案件の例"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="[--cw:min(36rem,84vw)] [--gap:1rem] sm:[--gap:1.5rem]"
    >
      <div className="overflow-hidden py-4">
        <div
          ref={trackRef}
          onTransitionEnd={onTransitionEnd}
          className={`ml-[50%] flex w-max items-stretch gap-[var(--gap)] ${animate ? "transition-transform duration-700 ease-[cubic-bezier(.22,.8,.24,1)]" : ""}`}
          style={{ transform: `translateX(calc(-1 * (${idx} * (var(--cw) + var(--gap)) + var(--cw) / 2)))` }}
        >
          {loop.map((p, i) => (
            <div
              key={i}
              aria-hidden={i !== idx}
              aria-roledescription="slide"
              aria-label={`${(i % N) + 1} / ${N}`}
              className="w-[var(--cw)] shrink-0 cursor-pointer"
              onClick={() => i !== idx && go(i)}
            >
              <ProjectCard p={p} active={i === idx} />
            </div>
          ))}
        </div>
      </div>

      {/* 操作 */}
      <div className="mt-6 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(idx - 1)}
          aria-label="前の案件"
          className="grid h-10 w-10 place-items-center rounded-full border border-brand-500/40 text-brand-500 transition-colors hover:bg-brand-500 hover:text-white"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.no}
              type="button"
              onClick={() => go(N + i)}
              aria-label={`案件例 ${p.no}`}
              aria-current={i === current}
              className={`h-2 transition-all duration-300 ${i === current ? "w-6 bg-brand-500" : "w-2 bg-ink/20 hover:bg-ink/40"}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(idx + 1)}
          aria-label="次の案件"
          className="grid h-10 w-10 place-items-center rounded-full border border-brand-500/40 text-brand-500 transition-colors hover:bg-brand-500 hover:text-white"
        >
          →
        </button>
      </div>
    </div>
  );
}
