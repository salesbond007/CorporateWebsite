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
    "セキュリティ対策",
    "情報セキュリティ",
    "情報セキュリティ対策",
    "情報セキュリティ顧問",
    "セキュプロ",
    "AI情報セキュリティ顧問",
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
  subtitle?: string;
  summary: string;
  /** summary の中で、ワインレッドの下線で強調する言葉 */
  marks?: string[];
  features: string[];
  /** 設定時は専用LPへ、未設定時は/servicesの該当カードへのアンカーリンクになる */
  href?: string;
  /** ServicesSectionでhover時に浮かび上がる背景写真 */
  image?: string;
  /** サービス図で示す「守りの層」の名前(例: 人材) */
  layer?: string;
  /** 準備中(リンクなし、「準備中」と表示する) */
  comingSoon?: boolean;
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
        number: "02",
        title: "セキュリティ対策事業",
        subtitle: "Security",
        summary:
          "人材と仕組みの2つの層で企業の守りを固め、必要な支援を一つの窓口で提供します。",
        features: [],
        image: "/services/cards/ai-solutions.jpg",
        children: [
          {
            slug: "ciso",
            layer: "人材",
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
            layer: "仕組み",
            number: "02",
            title: "SCS評価制度取得支援",
            subtitle: "SCS Evaluation",
            summary:
              "取引先から求められるセキュリティ対策の水準を示す「SCS評価制度」の取得に向けて、現状の確認から規程・体制の整備、審査への対応までを支援します。",
            features: [],
          },
        ],
      },
    ],
  },
];

/** AI/セキュリティ企業向けの事業。サービス一覧・ナビ・フッターに掲載する */
export const vendorCategory: Service = {
  slug: "for-vendors",
  number: "03",
  title: "AI/セキュリティ企業向け事業",
  subtitle: "For AI & Security Companies",
  summary:
    "AIやセキュリティのソリューションを提供する企業に向けて、ウェビナーを通じたリード獲得や、新規アポイントの創出など、販路を広げるための支援を行います。",
  features: [],
  children: [
    {
      slug: "webinar",
      number: "01",
      title: "成果報酬型リード獲得（ウェビナー事業）",
      href: "/services/webinar",
      subtitle: "Lead Generation",
      summary:
        "AI事業者・セキュリティ企業向けの、成果報酬型リード獲得サービス。ウェビナー（オンラインセミナー）の企画は一緒に、集客と配信はお任せ。AI/セキュリティに興味のある企業担当者を、1リード5,000円〜で開拓します。",
      features: [],
    },
    {
      slug: "apokomi",
      number: "02",
      title: "アポコミ（新規開拓支援）",
      href: "/services/apokomi",
      subtitle: "Inside Sales",
      summary:
        "テレアポ・フォーム・メール・手紙・SNSを総動員して、新規アポイントを獲りにいくインサイドセールス代行サービスです。",
      features: [],
    },
  ],
};

/** コミュニティ事業(SecuriTown)。サービス一覧・ナビ・フッターに掲載する */
export const communityCategory: Service = {
  slug: "community",
  number: "01",
  title: "コミュニティ事業",
  subtitle: "Community",
  summary:
    "セキュリティ人材やセキュリティ企業だけでなく、セキュリティの課題を持つ企業も集まるコミュニティを運営し、日本のセキュリティレベルを上げることに取り組みます。",
  features: [],
  children: [
    {
      slug: "securitown",
      number: "01",
      title: "SecuriTown｜コミュニティ",
      href: "/services/securitown",
      subtitle: "Community",
      summary:
        "セキュリティコミュニティ「SecuriTown」の運営。学生から第一人者までのセキュリティ人材、セキュリティ企業、そしてセキュリティの課題を持つ企業が集まり、交流会やカンファレンス、最新情報の共有を通じて、課題を持つ企業と、解決できる人・企業をつなぎます。",
      features: [],
    },
    {
      slug: "media",
      number: "02",
      title: "YOJIN｜セキュリティ専門メディア",
      subtitle: "Media",
      summary: "セキュリティの最新動向や、企業がとるべき対策をわかりやすく発信する専門メディアです。現在、公開に向けて準備中です。",
      comingSoon: true,
      features: [],
    },
  ],
};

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
