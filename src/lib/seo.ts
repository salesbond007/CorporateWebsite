import type { Metadata } from "next";
import { site } from "@/lib/site";
import { ogLocale, type Locale } from "@/i18n/config";

type PageMetaInput = {
  /** ページタイトル(レイアウトのテンプレートを使わず、この文字列をそのまま出力) */
  title: string;
  description: string;
  /** ロケール接頭辞なしのパス。トップは "/" */
  path: string;
  locale: Locale;
  /** meta keywords(任意) */
  keywords?: readonly string[];
  /** 本文が日本語だけのページ。英語URLも日本語ページを正式URLとし、重複を避ける */
  jaOnly?: boolean;
  /** SNS共有時のサイト名(既定は会社名。セキュプロLPでは「セキュプロ」) */
  siteName?: string;
};

/**
 * 各ページの title / description / canonical / OGP / Twitter を一括で組み立てる。
 * og:title・og:description は title・description と同じ内容にそろえる。
 */
export function pageMetadata({
  title,
  description,
  path,
  locale,
  keywords,
  jaOnly = false,
  siteName = site.name,
}: PageMetaInput): Metadata {
  const suffix = path === "/" ? "" : path;
  const url = `/${jaOnly ? "ja" : locale}${suffix}`;
  return {
    title: { absolute: title },
    description,
    ...(keywords?.length ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical: url,
      languages: {
        ja: `/ja${suffix}`,
        ...(jaOnly ? {} : { en: `/en${suffix}` }),
        "x-default": `/ja${suffix}`,
      },
    },
    openGraph: {
      type: "website",
      locale: ogLocale(locale),
      url,
      siteName,
      title,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

/** 各ページのメタ情報(文言は確定版。変更時はここを編集) */
export const pageMeta = {
  home: {
    title:
      "セールスボンド株式会社｜セキュリティ顧問・プロ人材・SCS評価制度取得支援",
    description:
      "AI時代のセキュリティを担い、日本企業の挑戦を支える基盤となる。セールスボンド株式会社は、企業とセキュリティのプロをつなぐハブとして、セキュリティのプロ人材活用「セキュプロ」、SCS評価制度取得支援で企業の守りを支えるほか、セキュリティコミュニティ「SecuriTown」の運営や、AI/セキュリティ企業向けの成果報酬型リード獲得（ウェビナー事業）、新規開拓支援「アポコミ」を行っています。",
  },
  services: {
    title:
      "サービス一覧（コミュニティ事業・セキュリティ対策事業・AI/セキュリティ企業向け事業）｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社のサービス一覧。セキュリティコミュニティ「SecuriTown」の運営、セキュリティのプロ人材を活用できる「セキュプロ」とSCS評価制度取得支援、AI/セキュリティ企業向けの成果報酬型リード獲得（ウェビナー事業）と新規開拓支援「アポコミ」をご紹介します。",
  },
  security: {
    title:
      "情報セキュリティ対策事業（情報セキュリティ顧問）｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社の情報セキュリティ対策事業。情報セキュリティ顧問による情報セキュリティ体制づくりやAI利用ルールの作成、ホームページの情報セキュリティ対策で、企業の情報と信頼を守り、安心して事業に挑戦できる環境づくりを支援します。",
  },
  webSecurity: {
    title:
      "ホームページの情報セキュリティ対策（診断・保守・移行）｜セールスボンド株式会社",
    description:
      "問い合わせフォーム、採用応募、会員登録など、ホームページは個人情報の受付窓口であり、同時にサイバー攻撃の標的でもあります。AI時代に求められる水準の情報セキュリティ対策で、情報漏洩のリスクを低減します。診断・保守・移行から選べ、無料相談も受け付けています。",
  },
  apokomi: {
    title: "インサイドセールス代行・アポイント獲得代行｜アポコミ",
    description:
      "アポコミは、テレアポ・フォーム・メール・手紙・SNSを総動員して、新規アポイントを獲りにいくインサイドセールス代行サービスです。準備から実行・改善までまるごと担当します。料金は要見積もり。無料相談・見積もり依頼を受け付けています。",
  },
  ciso: {
    title:
      "情報セキュリティ顧問｜大手企業と取引したい中小企業の社外CISO・AI情報セキュリティ対策｜セキュプロ",
    description:
      "大手企業と取引したい中小企業のための情報セキュリティ顧問。元 帝国データバンクグループ会社代表が監修し、専門家が社外の情報セキュリティ責任者（社外CISO）として就任。取引先のチェックシート回答、AI利用ルールづくり、個人情報漏洩・ランサムウェア対策まで支援します。月10万円〜（税別）。無料相談受付中。",
    keywords: [
      "情報セキュリティ顧問",
      "セキュリティ顧問",
      "情報セキュリティ",
      "セキュリティ",
      "社外CISO",
      "vCISO",
      "CISO",
      "顧問",
      "AI",
      "AIセキュリティ",
      "生成AI",
      "AI利用ルール",
      "AIガバナンス",
      "個人情報漏洩",
      "情報漏洩対策",
      "ランサムウェア対策",
      "サイバー攻撃",
      "セキュリティチェックシート",
      "委託先評価",
      "SCS評価制度",
      "ISMS",
      "中小企業",
      "大手企業との取引",
      "帝国データバンク",
      "セキュプロ",
      "セールスボンド",
    ],
  },
  webinar: {
    title: "AI事業者向けリード獲得ウェビナー・セミナー｜1リード5,000円〜｜セールスボンド株式会社",
    description:
      "AI事業者・セキュリティ企業向けの成果報酬型リード獲得サービス。ウェビナー（オンラインセミナー）の集客から配信までをセールスボンド株式会社が担当し、1リード5,000円〜（税別）で、有効リードの分だけご請求します。初期費用・月額費用は0円。",
    keywords: [
      "ウェビナー",
      "セミナー",
      "オンラインセミナー",
      "リード獲得",
      "成果報酬型リード獲得",
      "BtoBリード獲得",
      "見込み客獲得",
      "AI事業者向け",
      "AI企業",
      "セキュリティ企業",
      "SaaS",
      "ウェビナー集客",
      "セミナー集客",
      "集客代行",
      "共催ウェビナー",
      "共催セミナー",
      "ウェビナー運営代行",
      "成果報酬",
      "SecuriTown",
      "セールスボンド",
      "セールスボンド株式会社",
    ],
  },
  contact: {
    title: "お問い合わせ｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社へのお問い合わせはこちら。情報セキュリティ対策・コミュニティ・リード獲得・新規開拓支援に関するご相談を受け付けています。",
  },
  company: {
    title: "会社概要｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社（Sales Bond Co., Ltd.）の会社概要。代表取締役、設立、資本金、所在地（東京都新宿区西新宿）と、対面での打ち合わせ場所（Tokyo Innovation Base・渋谷駅周辺）をご案内します。",
  },
} as const;
