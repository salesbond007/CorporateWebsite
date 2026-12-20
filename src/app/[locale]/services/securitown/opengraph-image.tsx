import { ImageResponse } from "next/og";
import {
  LpOgImageTemplate,
  OG_CONTENT_TYPE,
  OG_SIZE,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";

export const runtime = "edge";
export const alt = "SecuriTown｜セキュリティに関わる人と企業が集まる、日本最大のコミュニティへ。";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const content = {
  brand: "SecuriTown",
  headingSize: 60,
  audience: "コミュニティ",
  lines: [
    [{ t: "セキュリティに関わる" }],
    [{ t: "人と企業が集まる、" }],
    [{ t: "日本最大のコミュニティへ。", wine: true }],
  ],
  lead: undefined as string | undefined,
  band: "学生から第一人者まで。人材・企業・海外のプロをつなぐ",
  cta: "参加無料",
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
