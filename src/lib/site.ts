import type { Dictionary } from "@/i18n/dictionary";

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.salesbond1962.com",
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
    "セキュリティ対策",
    "情報セキュリティ",
    "情報セキュリティ対策",
    "情報セキュリティ顧問",
    "セキュプロ",
    "AI情報セキュリティ顧問",
    "AI情報セキュリティ研修",
    "情報セキュリティ研修",
    "個人情報漏洩",
    "個人情報漏洩対策",
    "ランサムウェア対策",
    "サイバー攻撃対策",
    "中小企業の情報セキュリティ",
    "顧問",
    "AI",
    "AIセキュリティ",
    "CISO",
    "社外CISO",
    "vCISO",
    "セキュリティ顧問",
    "AIセキュリティ顧問",
    "生成AIガイドライン",
    "AI利用ガイドライン",
    "セキュリティチェックシート",
    "ホームページセキュリティ",
    "情報漏洩対策",
    "WordPress保守",
    "脆弱性診断",
    "新規開拓",
    "新規開拓支援",
    "経営顧問",
    "事業グロース",
    "営業顧問",
    "顧問紹介",
    "COO紹介",
    "営業代行",
    "インサイドセールス",
    "アポイント獲得",
    "BtoB営業",
    "BtoB営業支援",
    "営業BPO",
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
  subtitle?: string;
  summary: string;
  /** summary の中で、ワインレッドの下線で強調する言葉 */
  marks?: string[];
  features: string[];
  /** 設定時は専用LPへ、未設定時は/servicesの該当カードへのアンカーリンクになる */
  href?: string;
  /** ServicesSectionでhover時に浮かび上がる背景写真 */
  image?: string;
  /** このサービスに含まれる個別サービス(例: 情報セキュリティ対策 > ホームページの情報セキュリティ対策) */
  children?: Service[];
};

export type ServiceCategory = {
  key: string;
  title: string;
  services: Service[];
};

export const serviceCategories: ServiceCategory[] = [
  {
    key: "services",
    title: "サービス",
    services: [
      {
        slug: "ai-security",
        number: "01",
        title: "セキュリティ対策事業",
        subtitle: "Security",
        summary:
          "情報漏えいやサイバー攻撃などのリスクに備え、セキュリティのプロ人材、認証の取得、社員研修、製品選びまで、企業の守りを一つの窓口で支えます。",
        features: [],
        image: "/services/cards/ai-solutions.jpg",
        children: [
          {
            slug: "ciso",
            number: "01",
            title: "セキュプロ",
            href: "/services/ciso",
            subtitle: "Security Professionals",
            summary:
              "専任者を雇わずに、セキュリティのプロ人材を活用できるサービスです。相談役ひとりから専門家チームまで、課題やフェーズに合わせて必要なプロが対応します。",
            features: [],
            image: "/services/cards/ai-solutions.jpg",
          },
          {
            slug: "scs",
            number: "02",
            title: "SCS評価制度取得支援",
            subtitle: "SCS Evaluation",
            summary:
              "取引先から求められるセキュリティ対策の水準を示す「SCS評価制度」の取得に向けて、現状の確認から規程・体制の整備、審査への対応までを支援します。",
            features: [],
          },
          {
            slug: "training",
            number: "03",
            title: "企業向けセキュリティ研修",
            subtitle: "Security Training",
            summary:
              "社員一人ひとりが情報漏えいやサイバー攻撃のリスクを理解し、日々の業務で正しく判断できるよう、企業の実情に合わせた研修を行います。",
            features: [],
          },
          {
            slug: "selection",
            number: "04",
            title: "セキュリティサービスの選定/導入支援",
            subtitle: "Selection & Implementation",
            summary:
              "数多くあるセキュリティ製品・サービスの中から、企業の課題と予算に合うものを選び、導入と社内への定着までを支援します。",
            features: [],
          },
          {
            slug: "web-security",
            number: "05",
            title: "ホームページの情報セキュリティ対策",
            href: "/services/web-security",
            subtitle: "Website Security",
            summary:
              "問い合わせフォームや採用応募など、個人情報の入口になるホームページを守ります。「診断」「保守」「移行」の3つから必要なものだけを選べます。",
            features: [],
          },
        ],
      },
    ],
  },
];

/** 個人(セキュリティ人材)向けの登録ページ。コーポレートサイトからは別タブで開く */
export const talentLpPath = "/services/security-talent";

/** カテゴリを問わず全サービスを横断的に扱いたい場合用のフラット配列(子サービスも含む) */
export const services: Service[] = serviceCategories.flatMap((c) =>
  c.services.flatMap((s) => [s, ...(s.children ?? [])]),
);

export function navLabel(dict: Dictionary, key: NavKey): string {
  return dict.nav[key];
}

export const legalLinks = [
  { href: "/privacy", labelKey: "privacy" as const },
  { href: "/terms", labelKey: "terms" as const },
];
