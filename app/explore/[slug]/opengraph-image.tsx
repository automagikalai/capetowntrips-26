import { ImageResponse } from "next/og";
import { articles, getArticle } from "@/lib/articles";
import { OgCard, ogSize } from "@/lib/og-card";

export const alt = "Cape Town Trips travel guide";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  return new ImageResponse(
    <OgCard eyebrow={a?.category ?? "Cape Town Trips"} title={a?.title ?? "Cape Town travel guides"} footer="Cape Town Trips · local guides Glen and Ryan Manning" />,
    size,
  );
}
