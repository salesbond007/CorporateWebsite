import { ImageResponse } from "next/og";
import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  OgImageTemplate,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.name}｜AI時代のセキュリティを担い、日本企業の挑戦を支える基盤となる。`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const content = {
  eyebrow: "SECURITY FOR THE AI ERA",
  title: "AI時代のセキュリティを担い、",
  titleLine2: "日本企業の挑戦を支える",
  highlight: "基盤となる。",
  subtitle: "BOND EXPO（ウェビナー）・アポコミ・SecuriTown",
};

export default async function OgImage() {
  const text = Object.values(content).join("") + site.name + site.url;
  const fonts = await loadOgFonts(text);
  return new ImageResponse(<OgImageTemplate {...content} />, { ...OG_SIZE, fonts });
}
