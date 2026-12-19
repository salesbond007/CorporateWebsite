import { ImageResponse } from "next/og";
import {
  OG_CONTENT_TYPE,
  OG_SIZE,
  OgImageTemplate,
  loadOgFonts,
} from "@/components/seo/OgImageTemplate";
import { getArticleBySlug } from "@/lib/microcms";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const alt = "Article OG image";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default async function ArticleOgImage({
  params,
}: {
  params: { slug: string; locale: string };
}) {
  const article = await getArticleBySlug(params.slug);
  const eyebrow = article?.category?.name ?? "Article";
  const title = article?.title ?? "記事";
  const fonts = await loadOgFonts(eyebrow + title + site.name + site.url);

  return new ImageResponse(
    (
      <OgImageTemplate
        eyebrow={eyebrow}
        title={title}
      />
    ),
    { ...OG_SIZE, fonts },
  );
}
