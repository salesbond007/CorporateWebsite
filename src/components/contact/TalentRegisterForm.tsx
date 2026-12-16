"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { talentAreaOptions } from "@/lib/contact";
import { cn } from "@/lib/cn";

const inputClass =
  "w-full rounded-xl border border-[#EADDE1] bg-[#FDFAFB] px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-400/15";

function Label({ text, htmlFor }: { text: string; htmlFor: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-center gap-2 text-[13px] font-bold text-ink"
    >
      {text}
      <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-bold text-brand-500">
        必須
      </span>
    </label>
  );
}

/** セキュリティ人材の案件紹介LP の登録フォーム(お名前 / メールアドレス / 得意な領域) */
export function TalentRegisterForm({ privacyHref }: { privacyHref: string }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [area, setArea] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!name.trim() || !email.trim() || !area) {
      setError("すべての項目をご入力ください。");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("正しいメールアドレスをご入力ください。");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "talent_register",
          name,
          email,
          area,
          website,
        }),
      });
      const json: {
        ok?: boolean;
        error?: string;
        issues?: Record<string, string[]>;
      } = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        const issueText = json.issues && Object.values(json.issues).flat()[0];
        setError(
          issueText ??
            json.error ??
            "送信に失敗しました。時間をおいて再度お試しください。",
        );
        return;
      }
      setSent(true);
    } catch {
      setError("通信エラーが発生しました。時間をおいて再度お試しください。");
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="py-8 text-center" role="status">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-50 text-brand-500">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M5 12l5 5L20 7"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <p className="mt-5 text-lg font-black text-ink">ご登録ありがとうございます</p>
        <p className="mt-3 text-sm leading-relaxed text-ink/75">
          担当者より2営業日以内に
          <br />
          ご連絡いたします。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div>
        <Label text="お名前" htmlFor="talent-name" />
        <input
          id="talent-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="山田 太郎"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <Label text="メールアドレス" htmlFor="talent-email" />
        <input
          id="talent-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="example@mail.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </div>
      <div>
        <Label text="得意な領域" htmlFor="talent-area" />
        <div className="relative">
          <select
            id="talent-area"
            name="area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className={cn(
              inputClass,
              "cursor-pointer appearance-none pr-10",
              !area && "text-ink/40",
            )}
          >
            <option value="" disabled>
              選択してください
            </option>
            {talentAreaOptions.map((o) => (
              <option key={o.value} value={o.value} className="text-ink">
                {o.label}
              </option>
            ))}
          </select>
          <svg
            viewBox="0 0 20 20"
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-400"
          >
            <path
              d="M5 8l5 5 5-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* honeypot */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      {error ? (
        <p role="alert" className="rounded-lg bg-brand-50 px-3 py-2 text-sm font-bold text-brand-600">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="group relative mt-2 flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-[linear-gradient(135deg,#A83B57_0%,#7A1E35_55%,#61162A_100%)] px-6 py-4 text-base font-black tracking-wide text-white shadow-[0_14px_30px_-12px_rgba(122,30,53,0.75)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_36px_-12px_rgba(122,30,53,0.85)] disabled:cursor-wait disabled:opacity-70"
      >
        {/* 光が流れるハイライト */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-white/20 transition-transform duration-700 group-hover:translate-x-[400%]"
        />
        {sending ? "送信中…" : "無料で登録する"}
        {sending ? null : (
          <span
            aria-hidden="true"
            className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-sm transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        )}
      </button>

      <p className="text-center text-[11px] leading-relaxed text-ink/55">
        登録することで、
        <Link href={privacyHref} className="underline underline-offset-2 hover:text-brand-500">
          プライバシーポリシー
        </Link>
        に同意したものとみなします。
      </p>
    </form>
  );
}
