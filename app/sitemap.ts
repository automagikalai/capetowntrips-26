import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { absoluteUrl } from "@/lib/seo";
import { tours } from "@/lib/tours";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about",
    "/tours",
    "/explore",
    "/book",
    "/contact",
    ...tours.map((t) => `/tours/${t.slug}`),
    ...articles.map((a) => `/explore/${a.slug}`),
  ];
  return pages.map((p) => ({ url: absoluteUrl(p) }));
}
