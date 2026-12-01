import { ArticleCard } from "@/components/explore/ArticleCard";
import { SoftCta } from "@/components/explore/SoftCta";
import { Eyebrow } from "@/components/Eyebrow";
import { articles } from "@/lib/articles";
import { breadcrumbSchema, jsonLd, pageMeta, toursListSchema } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cape Town Travel Guides & Local Tips | Cape Town Trips",
  description:
    "Local advice on how to plan Cape Town, what to see and how to stay safe, from local guides Glen and Ryan Manning.",
  path: "/explore",
});

export default function ExplorePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(toursListSchema(articles.map((a) => ({ name: a.title, path: `/explore/${a.slug}` })))),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd(breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Explore", path: "/explore" }])),
        }}
      />
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_85%_15%,rgb(191_227_220/0.7),transparent_35%)] pb-[clamp(48px,6vw,72px)] pt-[clamp(64px,9vw,104px)]">
        <div className="container-page">
          <Eyebrow>Explore</Eyebrow>
          <h1 className="mb-[18px] mt-5 max-w-[800px] text-[clamp(2.6rem,6vw,4.8rem)]">
            Cape Town travel guides and <span className="text-ocean-teal">local tips</span>
          </h1>
          <p className="max-w-[640px] text-[1.15rem]">
            Practical advice from local guides Glen and Ryan Manning on how to plan your trip, what to see and how to travel well.
          </p>
        </div>
      </section>

      <section className="pb-[94px] max-sm:pb-[68px]">
        <div className="container-page grid gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      <SoftCta />
    </>
  );
}
