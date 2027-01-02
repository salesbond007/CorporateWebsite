import type { Dictionary } from "@/i18n/dictionary";

export const site = {
  // 公開先は www ありに統一する(環境変数が www なしでも、正式URL・サイトマップを www にそろえる)
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.salesbond1962.com").replace(
    "://salesbond1962.com",
    "://www.salesbond1962.com",
  ),
  /** 構造化データ(Organization)に出力する公式URL */
  officialUrl: "https://www.salesbond1962.com",
  /** Used by site-wide JSON-LD; locale-specific copy comes from the dictionary. */
  name: "セールスボンド株式会社",
  legalName: "セールスボンド株式会社",
  legalNameEn: "Sales Bond Co., Ltd.",
  /** SEO で狙うキーワード群 — Organization JSON-LD と meta keywords に展開 */
  keywords: [
    "セールスボンド",
    "セールスボンド株式会社",
    "Sales Bond",
    "セキュリティ",
    "情報セキュリティ",
    "AI",
    "AIセキュリティ",
    "セキュリティコミュニティ",
    "SecuriTown",
    "BOND EXPO",
    "リード獲得",
    "成果報酬型リード獲得",
    "ウェビナー",
    "共催ウェビナー",
    "セミナー",
    "AI事業者向けリード獲得",
    "アポコミ",
    "新規開拓",
    "新規開拓支援",
    "営業代行",
    "インサイドセールス",
    "アポイント獲得",
    "飯住",
    "イイズミ",
  ],
  slogan: "挑む企業に最短で、確実な解を。",
  email: "info@salesbond.jp",
  /** 外部メディア(フッター・メニュー・JSON-LDのsameAsに使用) */
  media: [{ name: "note", url: "https://note.com/bondai1962" }],
  address: {
    postalCode: "160-0023",
    addressJa: "東京都新宿区西新宿3-3-13 西新宿水間ビル2F",
    region: "Tokyo",
    locality: "Shinjuku-ku",
    streetAddress: "Nishi-Shinjuku 3-3-13, Nishi-Shinjuku Mizuma Building 2F",
    country: "JP",
  },
  founded: "2024-07",
  /** 構造化データ用の日本語住所 */
  addressJaParts: {
    region: "東京都",
    locality: "新宿区",
    street: "西新宿3-3-13 西新宿水間ビル2F",
  },
  registrationNumber: "T8012801023311",
  /** 代表者名 */
  founderName: "飯住",
  founderNameKana: "イイズミ",
} as const;

export type NavKey =
  | "top"
  | "services"
  | "blog"
  | "news"
  | "company"
  | "contact";

/**
 * トップページ内のセクションへのナビゲーション。
 * サービス一覧・お知らせ・会社概要はトップページ内に集約し、LPのみ別ページとする。
 */
export type NavItem = {
  key: NavKey;
  /** トップページ内のセクションへ移動する場合のアンカー */
  hash?: string;
  /** 別ページへ移動する場合のパス(ロケール接頭辞なし) */
  href?: string;
};

export const navigation: NavItem[] = [
  { key: "top" },
  { key: "services", href: "/services" },
  { key: "news", href: "/news" },
  { key: "company", href: "/company" },
  { key: "contact", href: "/contact" },
];

/** ナビゲーション項目のリンク先を組み立てる */
export function navHref(item: NavItem, locale: string): string {
  const home = `/${locale}`;
  if (item.href) return `${home}${item.href}`;
  return item.hash ? `${home}#${item.hash}` : home;
}

export type Service = {
  slug: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  href: string;
  /** サービスのカードで見せる写真 */
  photo: string;
};

/**
 * 提供しているサービス。カテゴリ分けはせず、この順番のまま
 * トップ・サービス一覧・ヘッダー・フッターに掲載する。
 */
export const services: Service[] = [
  {
    slug: "webinar",
    number: "01",
    title: "BOND EXPO｜ウェビナー",
    subtitle: "Webinar",
    summary:
      "AI事業者・セキュリティ企業向けの、成果報酬型リード獲得サービス。ウェビナー（オンラインセミナー）の企画は一緒に、集客と配信はお任せ。AI/セキュリティに興味のある企業担当者を、1リード5,000円〜で開拓します。",
    href: "/services/webinar",
    photo: "/photos/webinar/hero-1.webp",
  },
  {
    slug: "apokomi",
    number: "02",
    title: "アポコミ｜新規開拓支援",
    subtitle: "Inside Sales",
    summary:
      "テレアポ・フォーム・メール・手紙・SNSを総動員して、新規アポイントを獲りにいくインサイドセールス代行サービスです。",
    href: "/services/apokomi",
    photo: "/services/apokomi/hero.webp",
  },
  {
    slug: "securitown",
    number: "03",
    title: "SecuriTown｜コミュニティ",
    subtitle: "Community",
    summary:
      "学生から第一人者までのセキュリティ人材、セキュリティ企業、そしてセキュリティの課題を持つ企業が集まるコミュニティです。交流会やカンファレンス、最新情報の共有を通じて、課題を持つ企業と、解決できる人・企業をつなぎます。",
    href: "/services/securitown",
    photo: "/photos/securitown/hero-1.webp",
  },
];

export function navLabel(dict: Dictionary, key: NavKey): string {
  return dict.nav[key];
}

export const legalLinks = [
  { href: "/privacy", labelKey: "privacy" as const },
  { href: "/terms", labelKey: "terms" as const },
];
