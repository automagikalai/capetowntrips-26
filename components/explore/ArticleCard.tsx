import Link from "next/link";
import { getArticleImages } from "@/lib/article-images";
import { type Article, readingMinutes } from "@/lib/articles";
import { ArticleImage } from "./ArticleImage";

export function ArticleCard({ article }: { article: Article }) {
  const { hero, heroAlt } = getArticleImages(article.slug);
  return (
    <Link
      href={`/explore/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-white transition hover:-translate-y-[5px] hover:shadow-lift"
    >
      <div className="relative aspect-[3/2] overflow-hidden bg-seafoam">
        <ArticleImage
          src={hero}
          alt={heroAlt ?? article.imageAlt}
          theme={article.theme}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-6">
        <span className="self-start rounded-full bg-seafoam px-3 py-1 text-[0.78rem] font-bold text-cape-slate">{article.category}</span>
        <h3 className="text-[1.3rem]">{article.title}</h3>
        <p className="text-[0.95rem]">{article.excerpt}</p>
        <p className="mt-auto pt-3 text-[0.85rem]">{readingMinutes(article)} min read</p>
      </div>
    </Link>
  );
}
