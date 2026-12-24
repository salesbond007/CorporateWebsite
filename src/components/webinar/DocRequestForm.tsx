"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { isValidPhone, normalizePhone } from "@/lib/phone";

const input =
  "w-full border border-ink/20 bg-white px-3.5 py-3 text-base text-ink outline-none transition placeholder:text-ink/35 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

function Label({ text, required }: { text: string; required?: boolean }) {
  return (
    <span className="mb-1.5 flex items-center gap-2 text-sm font-bold text-ink">
      {text}
      <span
        className={
          required
            ? "bg-brand-500 px-1.5 py-0.5 text-[10px] font-bold text-white"
            : "bg-ink/10 px-1.5 py-0.5 text-[10px] font-bold text-ink/60"
        }
      >
        {required ? "必須" : "任意"}
      </span>
    </span>
  );
}

/** リード獲得ウェビナーLPの資料請求フォーム(送信先: /api/contact の service_lead) */
export function DocRequestForm({ privacyHref }: { privacyHref: string }) {
  const [company, setCompany] = useState("");
  const [department, setDepartment] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agreement, setAgreement] = useState(false);
  const [website, setWebsite] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    if (!company.trim() || !name.trim() || !email.trim() || !phone.trim()) {
      setError("必須項目をご入力ください。");
      return;
    }
    if (!isValidPhone(phone)) {
      setError("正しい電話番号をご入力ください。");
      return;
    }
    if (!agreement) {
      setError("個人情報の取り扱いへの同意が必要です。");
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "service_lead",
          service: "webinar",
          company,
          department,
          name,
          email,
          phone: normalizePhone(phone),
          topics: ["資料請求"],
          message: "",
          agreement: "on",
          website,
        }),
      });
      const json: { ok?: boolean; error?: string; issues?: Record<string, string[]> } = await res
        .json()
        .catch(() => ({}));
      if (!res.ok || !json.ok) {
        const issue = json.issues && Object.values(json.issues).flat()[0];
        setError(issue ?? json.error ?? "送信に失敗しました。時間をおいて再度お試しください。");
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
      <div className="py-10 text-center" role="status">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand-500 text-white">
          <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.6} aria-hidden="true">
            <path d="M5 12l5 5L20 7" />
          </svg>
        </span>
        <p className="mt-6 text-lg font-black text-ink">資料請求を受け付けました</p>
        <p className="mt-3 text-base leading-relaxed text-ink/75">
          ご入力いただいたメールアドレス宛に、
          <br />
          担当者より資料をお送りします。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <label className="block">
        <Label text="会社名" required />
        <input name="company" type="text" autoComplete="organization" placeholder="株式会社〇〇" value={company} onChange={(e) => setCompany(e.target.value)} className={input} />
      </label>
      <label className="block">
        <Label text="部署・役職" />
        <input name="department" type="text" autoComplete="organization-title" placeholder="マーケティング部 部長" value={department} onChange={(e) => setDepartment(e.target.value)} className={input} />
      </label>
      <label className="block">
        <Label text="お名前" required />
        <input name="name" type="text" autoComplete="name" placeholder="山田 太郎" value={name} onChange={(e) => setName(e.target.value)} className={input} />
      </label>
      <label className="block">
        <Label text="メールアドレス" required />
        <input name="email" type="email" autoComplete="email" placeholder="taro@example.co.jp" value={email} onChange={(e) => setEmail(e.target.value)} className={input} />
      </label>
      <label className="block">
        <Label text="電話番号" required />
        <input name="phone" type="tel" autoComplete="tel" placeholder="03-1234-5678" value={phone} onChange={(e) => setPhone(e.target.value)} className={input} />
      </label>

      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" />

      <label className="flex items-start gap-3 bg-[#F7F7F7] p-3.5 text-sm">
        <input type="checkbox" name="agreement" checked={agreement} onChange={(e) => setAgreement(e.target.checked)} className="mt-0.5 h-4 w-4" />
        <span className="leading-relaxed text-ink/80">
          <Link href={privacyHref} className="font-bold text-brand-500 underline underline-offset-4">
            個人情報の取り扱い
          </Link>
          に同意します
        </span>
      </label>

      {error ? (
        <p role="alert" className="border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={sending}
        className="flex h-16 w-full items-center justify-center gap-4 bg-brand-500 text-lg font-black tracking-[0.08em] text-white hover:bg-brand-600 disabled:opacity-60"
      >
        {sending ? "送信中..." : "資料を請求する（無料）"}
      </button>
    </form>
  );
}
