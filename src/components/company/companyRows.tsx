type Row = {
  label: string;
  value: React.ReactNode;
};

const linkClass =
  "inline-flex items-baseline gap-1 border-b border-ink/30 pb-0.5 text-ink transition-colors hover:border-brand-500 hover:text-brand-600";

export const companyRows: Row[] = [
  { label: "会社名", value: "セールスボンド株式会社（Sales Bond Co., Ltd.）" },
  { label: "代表取締役", value: "飯住 孝裕" },
  { label: "設立", value: "2024年7月" },
  { label: "資本金", value: "41,002,000円" },
  {
    label: "事業内容",
    value: (
      <ul className="space-y-1">
        <li>・完全成果報酬型のオンラインカンファレンス「BOND EXPO」の運営</li>
        <li>・新規開拓支援「アポコミ」の運営</li>
        <li>・セキュリティコミュニティ「SecuriTown」の運営（交流会・カンファレンスなどのイベント企画）</li>
      </ul>
    ),
  },
  {
    label: "共同創業者",
    value: (
      <span className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <span>柴田 泰成</span>
        <a
          href="https://sora-seed.jp/"
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          ソラシードスタートアップスタジオ/ソラシード3
          <span aria-hidden="true">↗</span>
          <span className="sr-only">(新しいタブで開く)</span>
        </a>
      </span>
    ),
  },
  { label: "登録番号", value: "T8012801023311" },
  {
    label: "住所",
    value: (
      <>
        〒160-0023
        <br />
        東京都新宿区西新宿3-3-13 西新宿水間ビル2F
      </>
    ),
  },
  { label: "取引銀行", value: "三井住友銀行 ／ 東京スター銀行" },
];
