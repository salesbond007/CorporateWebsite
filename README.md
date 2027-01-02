# Corporate Website

BtoB向けコーポレートサイト。Next.js 14 (App Router) + TypeScript + Tailwind CSS + microCMS。

## 構成

| パス | 役割 |
| --- | --- |
| `/` | トップページ |
| `/services` | サービス一覧 |
| `/services/webinar` | BOND EXPO（ウェビナー）のLP |
| `/services/apokomi` | アポコミのLP |
| `/services/securitown` | SecuriTown のLP |
| `/news` | ニュース一覧（microCMS のカテゴリ `news`） |
| `/blog/[slug]` | 記事詳細（microCMS） |
| `/company` | 会社概要 |
| `/contact` | お問い合わせ |
| `/api/contact` | フォームの送信API（Gmail SMTP） |

掲載するサービスと順番は `src/lib/site.ts` の `services` で変える。

## セットアップ

```bash
# 依存関係のインストール
npm install

# 環境変数を設定
cp .env.example .env.local
# .env.local を編集

# 開発サーバ
npm run dev
```

## 環境変数

`.env.example` を参照。主要なもの:

| 変数 | 用途 |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | OGP / sitemap で使うサイトURL |
| `MICROCMS_SERVICE_DOMAIN` | microCMSのサブドメイン |
| `MICROCMS_API_KEY` | microCMSのAPIキー |
| `GMAIL_USER` / `GMAIL_APP_PASSWORD` | 問い合わせフォームのメール送信 |
| `CONTACT_MAIL_FROM` | 送信元アドレス |
| `CONTACT_MAIL_TO_BUSINESS` | 企業様問い合わせの宛先 |

`MICROCMS_*` が未設定でもビルド・起動は可能。記事一覧は空表示になる。
`GMAIL_USER` / `GMAIL_APP_PASSWORD` が未設定の場合、問い合わせ送信はサーバログに出力されるドライランになる。

## CRM 連携

`/api/contact` はメール送信に加えて、`CRM_WEBHOOK_URL` が設定されていれば社内CRMの Webhook にも問い合わせデータを転送する。`CRM_WEBHOOK_TOKEN` を設定するとリクエストヘッダ `x-webhook-token` に付与される。`CRM_WEBHOOK_URL` が未設定なら転送はスキップされ、メール送信のみ動作する。

## microCMS スキーマ

**APIエンドポイント名**: `articles` (リスト形式)

| フィールドID | 種類 | 必須 |
| --- | --- | --- |
| `title` | テキストフィールド | ✓ |
| `slug` | テキストフィールド（半角英数記号） | ✓ |
| `description` | テキストエリア | |
| `body` | リッチエディタ（画像・動画埋め込み可） | ✓ |
| `thumbnail` | 画像 | |
| `category` | コンテンツ参照（カテゴリ） | |
| `tags` | 複数選択 | |

**カテゴリ用エンドポイント**: `categories` (リスト形式)

| フィールドID | 種類 |
| --- | --- |
| `name` | テキスト |
| `slug` | テキスト |

## 検索エンジン対応

- `src/app/sitemap.ts` で `/sitemap.xml` を自動生成
- `src/app/robots.ts` で `/robots.txt` を自動生成
- 記事ページは `revalidate = 60` でISR
