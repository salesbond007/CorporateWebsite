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
  siteName = site.name,
}: PageMetaInput): Metadata {
  const suffix = path === "/" ? "" : path;
  const url = `/${locale}${suffix}`;
  return {
    title: { absolute: title },
    description,
    ...(keywords?.length ? { keywords: [...keywords] } : {}),
    alternates: {
      canonical: url,
      languages: {
        ja: `/ja${suffix}`,
        en: `/en${suffix}`,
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
      "AI時代のセキュリティを担い、日本企業の挑戦を支える基盤となる。セールスボンド株式会社は、企業とセキュリティのプロをつなぐハブとして、セキュリティのプロ人材活用「セキュプロ」、SCS評価制度取得支援、セキュリティサービスの選定/導入支援で、企業の守りを支えます。",
  },
  services: {
    title:
      "サービス一覧（セキュリティ対策事業・経営顧問事業・コミュニティ事業）｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社のサービス一覧。セキュリティのプロ人材を活用できる「セキュプロ」、SCS評価制度取得支援、セキュリティサービスの選定/導入支援に加え、顧問・COO紹介と新規開拓支援「アポコミ」の経営顧問事業、セキュリティコミュニティ「SecuriTown」をご紹介します。",
  },
  security: {
    title:
      "情報セキュリティ対策事業（情報セキュリティ顧問）｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社の情報セキュリティ対策事業。情報セキュリティ顧問による情報セキュリティ体制づくりやAI利用ルールの作成、ホームページの情報セキュリティ対策で、企業の情報と信頼を守り、安心して事業に挑戦できる環境づくりを支援します。",
  },
  sales: {
    title:
      "経営顧問事業（顧問・COO紹介・新規開拓支援）｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社の経営顧問事業。元上場企業役員や元メガバンクCOOなど事業グロースを担う経営顧問・COOの紹介と、新規開拓のプロによるアポイント創出（アポコミ）で、企業の成長を支援します。",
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


  advisory: {
    title: "顧問・COO紹介｜3年の成長を1年で実現｜セールスボンド株式会社",
    description:
      "元上場企業役員や元メガバンクCOOなど、各業界のプロが経営に伴走する顧問・COO紹介サービス。販路開拓、アライアンス開拓、つながりの紹介で、ベンチャー企業や新規事業の早期グロースを支援します。無料相談受付中。",
  },
  webinar: {
    title: "AI・セキュリティ商材向けリード獲得サービス｜1リード5,000円〜の成果報酬型ウェビナー｜セールスボンド株式会社",
    description:
      "AI・DX・セキュリティに興味のある企業担当者を、1リード5,000円〜（税別）で開拓できる、AI・セキュリティ商材向けのリード獲得サービス。成果報酬型のウェビナーで集客します。企画・集客・当日の運営・リストの納品までお任せ。初期費用0円・月額費用0円。個人やフリーアドレスの申込は請求しません。毎月4社限定で無料相談を受付中。",
  },
  contact: {
    title: "お問い合わせ｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社へのお問い合わせはこちら。情報セキュリティ対策・経営顧問・新規開拓支援に関するご相談を受け付けています。",
  },
  company: {
    title: "会社概要｜セールスボンド株式会社",
    description:
      "セールスボンド株式会社（Sales Bond Co., Ltd.）の会社概要。代表取締役、設立、資本金、所在地（東京都新宿区西新宿）と、対面での打ち合わせ場所（Tokyo Innovation Base・渋谷駅周辺）をご案内します。",
  },
} as const;
