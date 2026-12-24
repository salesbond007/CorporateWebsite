import { ImageResponse } from "next/og";
import {
  LpOgImageTemplate,
  OG_CONTENT_TYPE,
  OG_SIZE,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";

export const runtime = "edge";
export const alt = "AI・DX・セキュリティに興味のある企業担当者を、1リード5,000円〜で開拓。｜AI・セキュリティ商材向けリード獲得サービス";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const content = {
  brand: "セールスボンド",
  headingSize: 54,
  audience: "AI・セキュリティ商材向け",
  lines: [
    [{ t: "AI・DX・セキュリティに興味のある" }],
    [{ t: "企業担当者を、" }],
    [{ t: "1リード" }, { t: "5,000円〜", wine: true }, { t: "で開拓。" }],
  ],
  lead: undefined as string | undefined,
  band: "企画・集客・運営をすべてお任せ　初期費用0円／月額費用0円",
  cta: "無料で相談する",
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
