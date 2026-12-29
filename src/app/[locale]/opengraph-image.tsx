import { ImageResponse } from "next/og";
import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  OgImageTemplate,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = `${site.name}｜ビジネスチャンスを創造する。人と人、企業と人をつなぎ、事業が広がるきっかけを生み出します。`;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

const content = {
  eyebrow: "CREATING BUSINESS CHANCES",
  title: "ビジネスチャンスを",
  highlight: "創造する。",
  subtitle: "人と人、企業と人をつなぎ、事業が広がるきっかけを生み出します。",
};

export default async function OgImage() {
  const text = Object.values(content).join("") + site.name + site.url;
  const fonts = await loadOgFonts(text);
  return new ImageResponse(<OgImageTemplate {...content} />, { ...OG_SIZE, fonts });
}
