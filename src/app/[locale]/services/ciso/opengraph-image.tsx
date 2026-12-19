import { ImageResponse } from "next/og";
import {
  LpOgImageTemplate,
  OG_CONTENT_TYPE,
  OG_SIZE,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";

export const runtime = "edge";
export const alt = "セキュプロ（法人向け）｜情報セキュリティのプロ人材を、雇わずに活用";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const content = {
  audience: "法人向け",
  lines: [
    [{ t: "情報セキュリティの" }, { t: "プロ人材", wine: true }, { t: "を、" }],
    [{ t: "雇わずに" }, { t: "活用", wine: true }],
  ],
  lead: undefined as string | undefined,
  band: "顧問ひとりから専門家チームまで、課題に合わせてプロが対応",
  cta: "無料相談",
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
