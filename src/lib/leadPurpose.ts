/** サービスLPのフォームの用件。ボタンとフォームの選択肢で同じ文言を使う */
export const leadPurposes = {
  consult: "出展について相談する",
  document: "資料をもらう",
} as const;

export type LeadPurpose = keyof typeof leadPurposes;

/** LPのボタンで選んだ用件をフォームへ伝えるイベント名 */
export const LEAD_PURPOSE_EVENT = "lead-purpose";
