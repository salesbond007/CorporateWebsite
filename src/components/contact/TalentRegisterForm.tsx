"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

const inputClass =
  "w-full border border-[#DDDDDD] bg-[#FAFAFA] px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-ink/35 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/10";

function Label({ text, htmlFor }: { text: string; htmlFor: string }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-1.5 flex items-center gap-2 text-[13px] font-bold text-ink"
    >
      {text}
      <span className="bg-[#F2F2F2] px-2 py-0.5 text-[10px] font-bold text-brand-500">
        必須
      </span>
    </label>
  );
}

/** セキュリティ人材の案件紹介LP の登録フォーム(メールアドレスのみ) */
export function TalentRegisterForm({ privacyHref }: { privacyHref: string }) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!email.trim()) {
      setError("メールアドレスをご入力ください。");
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
          email,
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
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#F2F2F2] text-brand-500">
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
        <p role="alert" className="bg-[#F2F2F2] px-3 py-2 text-sm font-bold text-brand-600">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="mt-2 flex w-full items-center justify-center gap-2 bg-brand-500 px-6 py-4 text-base font-black tracking-wide text-white transition-colors hover:bg-brand-600 disabled:cursor-wait disabled:opacity-70"
      >
        {sending ? "送信中…" : "無料登録"}
        {sending ? null : (
          <span
            aria-hidden="true"
            className="grid h-6 w-6 place-items-center rounded-full bg-white/20 text-sm"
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
