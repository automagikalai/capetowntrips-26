import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody, type Figure } from "@/components/explore/ArticleBody";
import { ArticleCard } from "@/components/explore/ArticleCard";
import { ArticleImage } from "@/components/explore/ArticleImage";
import { GuideNotice } from "@/components/explore/GuideNotice";
import { SoftCta } from "@/components/explore/SoftCta";
import { Eyebrow } from "@/components/Eyebrow";
import { Check } from "@/components/tour/Icons";
import { FaqList } from "@/components/tour/FaqList";
import { TourCard } from "@/components/tour/TourCard";
import { getArticleImages, showEmptyImageSlots } from "@/lib/article-images";
import { articles, authors, getArticle, readingMinutes } from "@/lib/articles";
import { absoluteUrl, breadcrumbSchema, jsonLd, pageMeta } from "@/lib/seo";
import { getTour } from "@/lib/tours";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return pageMeta({ title: a.seoTitle, description: a.metaDescription, path: `/explore/${a.slug}` });
}

const fmt = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-ZA", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const { hero, heroAlt, inline } = getArticleImages(slug);
  // Two inline photo spaces, placed after the sections named in the article
  const order = ["sea", "mountain", "vine", "safari", "road"] as const;
  const start = Math.max(0, order.indexOf(article.theme as (typeof order)[number]));
  const figures: Record<string, Figure> = {};
  article.inlineImages.forEach((slot, i) => {
    const photo = inline[i];
    if (!photo && !showEmptyImageSlots) return;
    figures[slot.after] = {
      src: photo?.src,
      alt: photo?.alt ?? slot.alt,
      theme: order[(start + i + 1) % order.length],
      hint: `Add ${i + 1}-<what-it-shows>.webp to public/images/explore/${slug}/`,
    };
  });
  const tours = article.tourSlugs.map((s) => getTour(s)).filter((t): t is NonNullable<typeof t> => Boolean(t));
  const related = article.related.map((s) => getArticle(s)).filter((a): a is NonNullable<typeof a> => Boolean(a));
  const url = absoluteUrl(`/explore/${article.slug}`);
  const author = authors[article.author];

  const postSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.published,
    dateModified: article.updated,
    image: hero ? [absoluteUrl(hero)] : undefined,
    author: { "@type": "Person", name: author.name },
    publisher: { "@id": `${absoluteUrl("/")}#organization` },
    mainEntityOfPage: url,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(postSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Explore", path: "/explore" },
              { name: article.title, path: `/explore/${article.slug}` },
            ]),
          ),
        }}
      />

      <article>
        <header className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_15%,rgb(191_227_220/0.7),transparent_35%)] pb-10 pt-[clamp(48px,7vw,88px)]">
          <div className="container-page max-w-[860px]">
            <nav aria-label="Breadcrumb" className="mb-5 text-[0.85rem]">
              <Link href="/" className="hover:text-ocean-teal">Home</Link>
              <span aria-hidden="true"> / </span>
              <Link href="/explore" className="hover:text-ocean-teal">Explore</Link>
            </nav>
            <Eyebrow>{article.category}</Eyebrow>
            <h1 className="mb-5 mt-4 text-[clamp(2.2rem,5vw,3.8rem)]">{article.title}</h1>
            <p className="text-[0.92rem]">
              By <strong className="text-cape-slate">{author.name}</strong> · Updated {fmt(article.updated)} · {readingMinutes(article)} min read
            </p>
          </div>
        </header>

        <div className="container-page max-w-[860px]">
          <div className="relative aspect-[16/9] overflow-hidden rounded-photo bg-seafoam">
            <ArticleImage src={hero} alt={heroAlt ?? article.imageAlt} theme={article.theme} sizes="(max-width: 900px) 100vw, 860px" preload />
          </div>
        </div>

        <div className="container-page max-w-[760px] py-14 max-sm:py-10">
          {article.topNotice && <GuideNotice variant="full" />}
          <p className="mb-8 rounded-card border-l-4 border-sunbird-gold bg-white p-5 text-[1.12rem] leading-relaxed text-cape-slate sm:p-6">
            {article.intro}
          </p>

          <div className="mb-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-card border border-line bg-white p-5">
              <p className="mb-3 font-heading text-[1rem] font-bold text-cape-slate">The short version</p>
              <ul className="space-y-2.5">
                {article.keyPoints.map((k) => (
                  <li key={k} className="flex gap-2.5 text-[0.95rem] text-cape-slate">
                    <Check className="mt-0.5 text-ocean-teal" />
                    {k}
                  </li>
                ))}
              </ul>
            </div>
            <nav aria-label="In this guide" className="rounded-card border border-line bg-white p-5">
              <p className="mb-3 font-heading text-[1rem] font-bold text-cape-slate">In this guide</p>
              <ul className="space-y-2 text-[0.95rem]">
                {article.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-cape-slate hover:text-ocean-teal">{s.heading}</a>
                  </li>
                ))}
                <li><a href="#faq" className="text-cape-slate hover:text-ocean-teal">Questions, answered</a></li>
              </ul>
            </nav>
          </div>

          <ArticleBody sections={article.sections} figures={figures} />

          <section id="faq" aria-labelledby="faq-h" className="mt-14 scroll-mt-28">
            <h2 id="faq-h" className="mb-5 text-[clamp(1.6rem,3vw,2.15rem)]">Questions, answered</h2>
            <FaqList faqs={article.faqs} />
          </section>

          <aside className="mt-12 rounded-card border border-line bg-white p-5 sm:p-6" aria-label="About the author">
            <p className="text-[0.78rem] font-black uppercase tracking-[0.12em] text-ocean-teal">About the author</p>
            <p className="mt-1 font-heading text-[1.15rem] font-bold text-cape-slate">{author.name}, {author.role.toLowerCase()}</p>
            <p className="mt-1.5 text-[0.95rem]">{author.bio}</p>
          </aside>

          <GuideNotice variant="short" />
        </div>

        {tours.length > 0 && (
          <section aria-labelledby="tours-h" className="bg-white py-[76px] max-sm:py-[56px]">
            <div className="container-page">
              <Eyebrow>If you’d like local company</Eyebrow>
              <h2 id="tours-h" className="mb-8 mt-4 text-[clamp(1.7rem,3.2vw,2.5rem)]">Tours mentioned in this guide</h2>
              <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
                {tours.map((t) => (
                  <TourCard key={t.slug} tour={t} />
                ))}
              </div>
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="more-h" className="py-[76px] max-sm:py-[56px]">
            <div className="container-page">
              <h2 id="more-h" className="mb-8 text-[clamp(1.7rem,3.2vw,2.5rem)]">More guides</h2>
              <div className="grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
                {related.map((a) => (
                  <ArticleCard key={a.slug} article={a} />
                ))}
              </div>
            </div>
          </section>
        )}
      </article>

      <SoftCta />
    </>
  );
}
