import { ImageResponse } from "next/og";
import {
  LpOgImageTemplate,
  OG_CONTENT_TYPE,
  OG_SIZE,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";

export const runtime = "edge";
export const alt = "リード獲得とブランディングを両立する 完全成果報酬型のオンラインカンファレンス｜BONDオンラインカンファレンス";
export const size = OG_SIZE;
export const content = {
  brand: "BONDオンラインカンファレンス",
  headingSize: 58,
  audience: "AI・SaaS・セキュリティ関連企業",
  lines: [
    [{ t: "リード獲得とブランディングを" }],
    [{ t: "両立する、" }, { t: "完全成果報酬型", wine: true }, { t: "の" }],
    [{ t: "オンラインカンファレンス" }],
  ],
  band: "有効リード 5,000円〜　比較検討されない構造",
  cta: "出展相談・資料請求",
};

export default async function OgImage() {
  const text =
    content.brand +
    content.audience +
    content.lines.flat().map((s) => s.t).join("") +
    content.band +
    content.cta;
  const fonts = await loadOgFonts(text);
  return new ImageResponse(<LpOgImageTemplate {...content} />, { ...OG_SIZE, fonts });
}
