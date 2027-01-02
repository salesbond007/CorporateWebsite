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
  /** SNS共有時のサイト名(既定は会社名) */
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
    title: "セールスボンド株式会社｜BOND EXPO（ウェビナー）・アポコミ・SecuriTown",
    description:
      "AI時代のセキュリティを担い、日本企業の挑戦を支える基盤となる。セールスボンド株式会社は、完全成果報酬型のオンラインカンファレンス「BOND EXPO」、新規開拓支援「アポコミ」、セキュリティコミュニティ「SecuriTown」を運営しています。",
  },
  services: {
    title: "サービス一覧（BOND EXPO・アポコミ・SecuriTown）｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社のサービス一覧。完全成果報酬型のオンラインカンファレンス「BOND EXPO」、新規開拓支援「アポコミ」、セキュリティコミュニティ「SecuriTown」をご紹介します。",
  },
  apokomi: {
    title: "インサイドセールス代行・アポイント獲得代行｜アポコミ",
    description:
      "アポコミは、テレアポ・フォーム・メール・手紙・SNSを総動員して、新規アポイントを獲りにいくインサイドセールス代行サービスです。準備から実行・改善までまるごと担当します。料金は要見積もり。無料相談・見積もり依頼を受け付けています。",
  },
  webinar: {
    title: "完全成果報酬型のオンラインカンファレンス｜BONDオンラインカンファレンス（BOND EXPO）",
    description:
      "リード獲得とブランディングを両立する、完全成果報酬型のオンラインカンファレンス。有効リード5,000円〜、固定費は0円。1ジャンル1商材までなので、競合と比較検討されません。AI・業務効率化・セキュリティに興味のあるリードを獲得できます。",
    keywords: [
      "BONDオンラインカンファレンス",
      "BOND EXPO",
      "オンラインカンファレンス",
      "オンライン展示会",
      "ブランディング",
      "ウェビナー",
      "セミナー",
      "オンラインセミナー",
      "リード獲得",
      "成果報酬型リード獲得",
      "BtoBリード獲得",
      "見込み客獲得",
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
      "セールスボンド",
      "セールスボンド株式会社",
    ],
  },
  contact: {
    title: "お問い合わせ｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社へのお問い合わせはこちら。ウェビナー・新規開拓支援・コミュニティに関するご相談を受け付けています。",
  },
  company: {
    title: "会社概要｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社（Sales Bond Co., Ltd.）の会社概要。代表取締役、設立、資本金、所在地（東京都新宿区西新宿）と、対面での打ち合わせ場所（Tokyo Innovation Base・渋谷駅周辺）をご案内します。",
  },
} as const;
