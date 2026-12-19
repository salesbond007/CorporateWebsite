import { ImageResponse } from "next/og";
import {
  LpOgImageTemplate,
  OG_CONTENT_TYPE,
  OG_SIZE,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";

export const runtime = "edge";
export const alt = "セキュプロ（個人向け）｜セキュリティ専門の案件を紹介";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const content = {
  audience: "個人向け",
  lines: [[{ t: "セキュリティ専門", wine: true }, { t: "の" }], [{ t: "案件を紹介" }]],
  lead: "案件探しから単価交渉まで、一気通貫でサポート" as string | undefined,
  band: "現場のエンジニアから、コンサルタント、CISOまで",
  cta: "無料登録",
};

export default async function OgImage() {
  const text =
    "セキュプロ" +
    content.audience +
    content.lines.flat().map((s) => s.t).join("") +
    (content.lead ?? "") +
    content.band +
    content.cta;
  const fonts = await loadOgFonts(text);
  return new ImageResponse(<LpOgImageTemplate {...content} />, { ...OG_SIZE, fonts });
}
