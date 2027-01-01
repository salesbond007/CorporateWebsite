import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  apokomiLeadSchema,
  serviceLeadSchema,
  aiCheckSchema,
  aiCheckEmployeeOptions,
  serviceLeadServices,
  generalContactSchema,
  professionalContactSchema,
  webSecurityDiagnosisSchema,
  talentRegisterSchema,
  talentAreaOptions,
  type ContactFormType,
} from "@/lib/contact";

export const runtime = "nodejs";

const gmailUser = process.env.GMAIL_USER;
const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

const transporter =
  gmailUser && gmailPass
    ? nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: { user: gmailUser, pass: gmailPass },
      })
    : null;

const fromAddress =
  process.env.CONTACT_MAIL_FROM ??
  `Sales Bond <${gmailUser ?? "info@salesbond.jp"}>`;
const toBusiness = process.env.CONTACT_MAIL_TO_BUSINESS ?? "info@salesbond.jp";
const toProfessional =
  process.env.CONTACT_MAIL_TO_PROFESSIONAL ?? "info@salesbond.jp";

// ============================================================
// CRM 連携: 問い合わせを CRM Webhook にも転送する
// ============================================================
const crmWebhookUrl = process.env.CRM_WEBHOOK_URL;
const crmWebhookToken = process.env.CRM_WEBHOOK_TOKEN;

function buildCrmPayload(type: ContactFormType, data: Record<string, unknown>) {
  const d = data as Record<string, unknown>;
  const get = (k: string) => (typeof d[k] === "string" ? (d[k] as string) : "");

  const company = get("company");
  const lastName = get("lastName");
  const firstName = get("firstName");
  const contactName =
    [lastName, firstName].filter(Boolean).join(" ") || get("name") || "";

  const subject =
    humanize("inquiryType", d.inquiryType) || "Webサイトからの問い合わせ";
  const message = get("message");

  const skip = new Set([
    "website",
    "agreement",
    "type",
    "email",
    "phone",
    "company",
    "lastName",
    "firstName",
    "name",
    "message",
  ]);
  const detailLines = Object.entries(data)
    .filter(([k, v]) => !skip.has(k) && v !== "" && v != null)
    .map(([k, v]) => `${fieldLabels[k] ?? k}: ${humanize(k, v)}`);

  const body =
    [message, detailLines.length ? `\n[詳細]\n${detailLines.join("\n")}` : ""]
      .filter(Boolean)
      .join("")
      .trim() || "(本文なし)";

  return {
    company_name: company,
    contact_name: contactName,
    email: get("email"),
    phone: get("phone"),
    subject,
    body,
    source: `website-${type}`,
  };
}

async function forwardToCRM(
  type: ContactFormType,
  data: Record<string, unknown>,
) {
  if (!crmWebhookUrl) return;
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (crmWebhookToken) headers["x-webhook-token"] = crmWebhookToken;

    const res = await fetch(crmWebhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify(buildCrmPayload(type, data)),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) {
      const text = await res.text().catch(() => "");
      console.error("[contact->crm] forward failed", {
        status: res.status,
        text,
      });
    } else {
      console.info("[contact->crm] forwarded", { type });
    }
  } catch (err) {
    console.error("[contact->crm] forward threw", err);
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

const fieldLabels: Record<string, string> = {
  company: "会社名",
  companyAddress: "本社所在地",
  corporateNumber: "法人番号",
  lastName: "姓",
  firstName: "名",
  name: "お名前",
  furigana: "フリガナ",
  email: "メールアドレス",
  phone: "電話番号",
  department: "部署",
  position: "役職",
  employeeCount: "従業員数",
  inquiryType: "お問い合わせ種別",
  siteUrl: "診断対象のURL",
  channels: "検討中のチャネル",
  targetApo: "月間の目標アポイント数",
  serviceTypes: "対象サービス",
  partnerTypes: "パートナーの種類",
  message: "お問い合わせ内容",
  expertise: "専門分野",
  experienceYears: "経験年数",
  workStyle: "希望稼働形態",
  portfolio: "ポートフォリオURL",
  budget: "予算",
  service: "サービス",
  topics: "ご相談テーマ",
  employees: "従業員数",
  request: "お申し込み内容",
  product: "申し込み元",
  area: "得意な領域",
};

const enumLabels: Record<string, Record<string, string>> = {
  position: {
    executive: "経営者・役員",
    "general-manager": "部長",
    manager: "課長",
    "section-chief": "係長・主任",
    staff: "一般社員",
    contract: "契約・嘱託・派遣等",
    other: "その他",
  },
  employeeCount: {
    "1": "1人、個人事業主",
    "2-5": "2〜5人",
    "6-30": "従業員数6〜30人",
    "31-200": "従業員数31〜200人",
    "201-600": "従業員数201〜600人",
    "601-2000": "従業員数601〜2,000人",
    "2001-plus": "従業員数2,001人以上",
  },
  inquiryType: {
    service: "サービスについて",
    partnership: "パートナーについて",
    proposal: "ご提案 / 営業",
    other: "その他",
    estimate: "お見積り依頼",
  },
  serviceTypes: {
    "ai-security": "セキュリティ対策事業",
    "lead-generation": "成果報酬型リード獲得（ウェビナー事業）",
    "web-security": "ホームページの情報セキュリティ対策",
    "other-service": "その他",
  },
  channels: {
    tele: "テレアポ",
    form: "問い合わせフォーム",
    email: "メール",
    letter: "手紙BDR",
    sns: "SNS（DM）",
    undecided: "相談して決めたい",
  },
  targetApo: {
    "under-10": "〜10件",
    "10-30": "10〜30件",
    "over-30": "30件以上",
    undecided: "未定",
  },
  service: serviceLeadServices,
  request: { document: "資料請求", check: "無料相談" },
  product: { ciso: "情報セキュリティ顧問LP" },
  employees: Object.fromEntries(
    aiCheckEmployeeOptions.map((o) => [o.value, o.label]),
  ),
  area: Object.fromEntries(talentAreaOptions.map((o) => [o.value, o.label])),
  partnerTypes: {
    "security-partner": "セキュリティ対策事業のパートナー",
  },
};

/** セキュプロ 情報セキュリティ LP の名前 */
function aiBrand(_data: Record<string, unknown>): string {
  return "セキュプロ 情報セキュリティ顧問";
}

/** セキュプロ 情報セキュリティ LP のフォームの申し込み種別(件名用) */
function aiCheckLabel(data: Record<string, unknown>): string {
  return data.request === "check" ? "無料相談のお申し込み" : "資料請求";
}

/** 簡易LPのフォームで選ばれたサービス名(件名・自動返信用) */
function serviceLabel(data: Record<string, unknown>): string {
  const key = String(data.service ?? "") as keyof typeof serviceLeadServices;
  return serviceLeadServices[key] ?? "お問い合わせ";
}

/** 簡易LPのフォームの種類。リード獲得(ウェビナー事業)LPは資料請求、それ以外は無料相談 */
function serviceAction(data: Record<string, unknown>): string {
  return data.service === "webinar" ? "資料請求" : "無料相談のお申し込み";
}

function humanize(key: string, value: unknown): string {
  if (Array.isArray(value)) {
    const map = enumLabels[key];
    return value.map((v) => map?.[String(v)] ?? String(v)).join(" / ");
  }
  const str = String(value ?? "");
  const map = enumLabels[key];
  return map?.[str] ?? str;
}

function renderHtml(type: ContactFormType, data: Record<string, unknown>) {
  const rows = Object.entries(data)
    .filter(
      ([key]) => key !== "website" && key !== "agreement" && key !== "type",
    )
    .map(([key, value]) => {
      const label = fieldLabels[key] ?? key;
      const display = humanize(key, value);
      return `
        <tr>
          <th align="left" style="padding:10px 14px;background:#FAF7F2;border-bottom:1px solid #E6E6E6;width:160px;">${escapeHtml(label)}</th>
          <td style="padding:10px 14px;border-bottom:1px solid #E6E6E6;white-space:pre-wrap;">${escapeHtml(display)}</td>
        </tr>
      `;
    })
    .join("");

  const heading =
    type === "professional"
      ? "プロ人材お問い合わせ"
      : type === "apokomi_lead"
        ? "【アポコミ】無料相談・見積もり依頼"
        : type === "service_lead"
          ? `【${serviceLabel(data)}】${serviceAction(data)}`
          : type === "ai_check"
            ? `【${aiBrand(data)}】${aiCheckLabel(data)}`
            : type === "web_security_diagnosis"
              ? "ホームページの情報セキュリティ 無料簡易診断のお申し込み"
              : type === "talent_register"
                ? "【セキュプロ】セキュリティ人材の登録"
                : "お問い合わせ(企業)";

  return `<!doctype html>
  <html><body style="font-family:-apple-system,'Segoe UI',sans-serif;color:#1A1A1A;">
    <h2 style="border-left:4px solid #7A1E35;padding-left:10px;">${heading}</h2>
    <table cellpadding="0" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px;">
      ${rows}
    </table>
  </body></html>`;
}

export async function POST(req: Request) {
  let payload: unknown;
  try {
    payload = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const body = (payload ?? {}) as { type?: ContactFormType } & Record<
    string,
    unknown
  >;
  const type = body.type;

  if (
    type !== "professional" &&
    type !== "general" &&
    type !== "apokomi_lead" &&
    type !== "service_lead" &&
    type !== "ai_check" &&
    type !== "web_security_diagnosis" &&
    type !== "talent_register"
  ) {
    return NextResponse.json({ error: "Invalid form type" }, { status: 400 });
  }

  const schema =
    type === "professional"
      ? professionalContactSchema
      : type === "apokomi_lead"
        ? apokomiLeadSchema
        : type === "service_lead"
          ? serviceLeadSchema
          : type === "ai_check"
            ? aiCheckSchema
            : type === "web_security_diagnosis"
              ? webSecurityDiagnosisSchema
              : type === "talent_register"
                ? talentRegisterSchema
                : generalContactSchema;
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Validation failed",
        issues: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // Honeypot check
  if ((parsed.data as { website?: string }).website) {
    return NextResponse.json({ ok: true });
  }

  const to =
    type === "professional" || type === "talent_register"
      ? toProfessional
      : toBusiness;
  const subject =
    type === "apokomi_lead"
      ? "【アポコミ】無料相談・見積もり依頼"
      : type === "service_lead"
        ? `【${serviceLabel(parsed.data as Record<string, unknown>)}】${serviceAction(parsed.data as Record<string, unknown>)}`
        : type === "ai_check"
          ? `【${aiBrand(parsed.data as Record<string, unknown>)}】${aiCheckLabel(parsed.data as Record<string, unknown>)}`
          : type === "web_security_diagnosis"
            ? "【無料簡易診断】ホームページの情報セキュリティ対策のお申し込み"
            : type === "talent_register"
              ? "【セキュプロ】セキュリティ人材の登録"
              : "ホームページからの問い合わせ";

  if (!transporter) {
    console.warn(
      "[contact] GMAIL_USER / GMAIL_APP_PASSWORD is not set. Logging form data instead.",
    );
    console.info({ type, data: parsed.data });
    return NextResponse.json({ ok: true, dryRun: true });
  }

  const replyTo =
    typeof (parsed.data as { email?: string }).email === "string"
      ? (parsed.data as { email: string }).email
      : undefined;

  try {
    const info = await transporter.sendMail({
      from: fromAddress,
      to,
      replyTo,
      subject,
      html: renderHtml(type, parsed.data as Record<string, unknown>),
    });
    console.info("[contact] sent", { messageId: info.messageId, to, type });
    await forwardToCRM(type, parsed.data as Record<string, unknown>);

    if (
      type === "general" ||
      type === "apokomi_lead" ||
      type === "service_lead" ||
      type === "ai_check" ||
      type === "web_security_diagnosis" ||
      type === "talent_register"
    ) {
      const senderEmail = (parsed.data as { email?: string }).email;
      const lastName = String(
        (parsed.data as { lastName?: string }).lastName ?? "",
      ).trim();
      const name = String((parsed.data as { name?: string }).name ?? "").trim();
      const addressee = type === "general" ? lastName : name;

      if (senderEmail) {
        const autoReplyText =
          type === "talent_register"
            ? `${addressee ? `${addressee} 様\n\n` : ""}はじめまして。
セキュプロ（運営：セールスボンド株式会社）でございます。

この度はセキュリティ人材の案件紹介エージェント「セキュプロ」にご登録いただき、誠にありがとうございます。

いただいた内容を確認のうえ、担当者より2営業日以内にご連絡いたします。今しばらくお待ちくださいますようお願いいたします。

何卒よろしくお願い申し上げます。

────────────────────────────
セキュプロ／セールスボンド株式会社
〒160-0023 東京都新宿区西新宿3丁目3番13号 西新宿水間ビル2F
Email：info@salesbond.jp
HP：https://www.salesbond1962.com/ja/services/security-talent
────────────────────────────
※このメールは自動送信です。ご返信いただいてもお答えできません。`
            : type === "web_security_diagnosis"
            ? `${String((parsed.data as { company?: string }).company ?? "").trim()}
${addressee} 様

お世話になっております。
セールスボンド株式会社でございます。

この度はホームページの情報セキュリティ対策の無料簡易診断にお申し込みいただき、誠にありがとうございます。

いただいたURLをもとに簡易診断を行い、担当者より結果と今後のご提案についてご連絡いたします。今しばらくお待ちくださいますようお願いいたします。

何卒よろしくお願い申し上げます。

────────────────────────────
セールスボンド株式会社
〒160-0023 東京都新宿区西新宿3丁目3番13号 西新宿水間ビル2F
Email：info@salesbond.jp
HP：https://www.salesbond1962.com
────────────────────────────
※このメールは自動送信です。ご返信いただいてもお答えできません。`
            : type === "ai_check"
              ? `${String((parsed.data as { company?: string }).company ?? "").trim()}
${addressee} 様

お世話になっております。
${aiBrand(parsed.data as Record<string, unknown>)}（運営：セールスボンド株式会社）でございます。

この度は${(parsed.data as { request?: string }).request === "check" ? "無料相談にお申し込みいただき" : `${aiBrand(parsed.data as Record<string, unknown>)} の資料をご請求いただき`}、誠にありがとうございます。

${(parsed.data as { request?: string }).request === "check" ? "いただいた内容を確認のうえ、担当者より2営業日以内に日程調整のご連絡をいたします。" : "担当者より2営業日以内に、資料をメールでお送りいたします。"}今しばらくお待ちくださいますようお願いいたします。

何卒よろしくお願い申し上げます。

────────────────────────────
${aiBrand(parsed.data as Record<string, unknown>)}／セールスボンド株式会社
〒160-0023 東京都新宿区西新宿3丁目3番13号 西新宿水間ビル2F
Email：info@salesbond.jp
HP：https://www.salesbond1962.com/ja/services/ciso
────────────────────────────
※このメールは自動送信です。ご返信いただいてもお答えできません。`
              : type === "service_lead"
                ? `${String((parsed.data as { company?: string }).company ?? "").trim()}
${addressee} 様

お世話になっております。
セールスボンド株式会社でございます。

この度は「${serviceLabel(parsed.data as Record<string, unknown>)}」の${(parsed.data as { service?: string }).service === "webinar" ? "資料をご請求いただき" : "無料相談にお申し込みいただき"}、誠にありがとうございます。

いただいた内容を確認のうえ、担当者より2営業日以内にご連絡いたします。今しばらくお待ちくださいますようお願いいたします。

何卒よろしくお願い申し上げます。

────────────────────────────
セールスボンド株式会社
〒160-0023 東京都新宿区西新宿3丁目3番13号 西新宿水間ビル2F
Email：info@salesbond.jp
HP：https://www.salesbond1962.com
────────────────────────────
※このメールは自動送信です。ご返信いただいてもお答えできません。`
                : type === "apokomi_lead"
                  ? `${String((parsed.data as { company?: string }).company ?? "").trim()}
${addressee} 様

お世話になっております。
アポコミ(セールスボンド株式会社)でございます。

この度はアポコミの無料相談・見積もりのご依頼をいただき、誠にありがとうございます。

いただいた内容を確認のうえ、担当者より2営業日以内にご連絡いたします。今しばらくお待ちくださいますようお願いいたします。

何卒よろしくお願い申し上げます。

────────────────────────────
セールスボンド株式会社
〒160-0023 東京都新宿区西新宿3丁目3番13号 西新宿水間ビル2F
Email：info@salesbond.jp
HP：https://www.salesbond1962.com
────────────────────────────
※このメールは自動送信です。ご返信いただいてもお答えできません。`
                  : `${String((parsed.data as { company?: string }).company ?? "").trim()}
${addressee} 様

お世話になっております。
セールスボンド株式会社でございます。

この度は弊社ホームページよりお問い合わせをいただき、誠にありがとうございます。

内容を確認のうえ、担当者より改めてご連絡を差し上げますので、今しばらくお待ちくださいますようお願いいたします。

何卒よろしくお願い申し上げます。

────────────────────────────
セールスボンド株式会社
〒160-0023 東京都新宿区西新宿3丁目3番13号 西新宿水間ビル2F
Email：info@salesbond.jp
HP：https://www.salesbond1962.com
────────────────────────────
※このメールは自動送信です。ご返信いただいてもお答えできません。`;

        const autoReplySubject =
          type === "talent_register"
            ? "ご登録ありがとうございます(セキュプロ)"
            : type === "web_security_diagnosis"
            ? "無料簡易診断のお申し込みありがとうございます(セールスボンド株式会社)"
            : type === "ai_check"
              ? `${(parsed.data as { request?: string }).request === "check" ? "無料相談のお申し込み" : "資料のご請求"}ありがとうございます(${aiBrand(parsed.data as Record<string, unknown>)})`
              : type === "service_lead"
                ? `${(parsed.data as { service?: string }).service === "webinar" ? "資料のご請求" : "無料相談のお申し込み"}ありがとうございます(${serviceLabel(parsed.data as Record<string, unknown>)})`
                : type === "apokomi_lead"
                  ? "無料相談・見積もりのご依頼ありがとうございます(アポコミ)"
                  : "お問い合わせありがとうございます(セールスボンド株式会社)";

        try {
          await transporter.sendMail({
            from: fromAddress,
            to: senderEmail,
            subject: autoReplySubject,
            text: autoReplyText,
          });
          console.info("[contact] auto-reply sent", { to: senderEmail });
        } catch (replyErr) {
          const r = replyErr as { code?: string; message?: string };
          console.error("[contact] auto-reply failed", {
            code: r.code,
            message: r.message,
            to: senderEmail,
          });
          // 自動返信の失敗は本体の成功を覆さない
        }
      }
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    const e = err as { code?: string; response?: string; message?: string };
    console.error("[contact] send threw", {
      code: e.code,
      response: e.response,
      message: e.message,
      from: fromAddress,
      to,
      type,
    });
    return NextResponse.json(
      { error: "送信に失敗しました。時間をおいて再度お試しください。" },
      { status: 500 },
    );
  }
}
