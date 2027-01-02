/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  /** 削除したページは関連ページへ恒久リダイレクト(検索結果に古いページが残らないように) */
  async redirects() {
    // physical-ai-training は検索結果から早く消すため、middleware で 410(削除済み)を返す
    const toServices = ["bondtech", "hardware-development", "security"];
    return [
      ...toServices.map((slug) => ({
        source: `/:locale(ja|en)/services/${slug}`,
        destination: "/:locale/services",
        permanent: true,
      })),
      {
        source: "/:locale(ja|en)/about",
        destination: "/:locale/company",
        permanent: true,
      },
      // 記事の一覧・検索・カテゴリ別ページは廃止し、ニュースに一本化
      {
        source: "/:locale(ja|en)/blog",
        destination: "/:locale/news",
        permanent: true,
      },
      {
        source: "/:locale(ja|en)/blog/search",
        destination: "/:locale/news",
        permanent: true,
      },
      {
        source: "/:locale(ja|en)/blog/category/:slug",
        destination: "/:locale/news",
        permanent: true,
      },
      {
        source: "/:locale(ja|en)/ai-tsushin",
        destination: "/:locale/news",
        permanent: true,
      },
      {
        source: "/:locale(ja|en)/contact/:kind(business|partner|professional)",
        destination: "/:locale/contact",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.microcms-assets.io",
      },
      {
        protocol: "https",
        hostname: "i.imgur.com",
      },
    ],
  },
};

module.exports = nextConfig;
