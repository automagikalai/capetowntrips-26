import Link from "next/link";
import { type Article, readingMinutes } from "@/lib/articles";

/** Links from a tour page to the Explore guides that mention it. */
export function TourGuides({ guides }: { guides: Article[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {guides.map((g) => (
        <li key={g.slug}>
          <Link
            href={`/explore/${g.slug}`}
            className="group flex h-full flex-col rounded-card border border-line bg-white p-5 transition hover:-translate-y-1 hover:shadow-lift"
          >
            <span className="mb-2 self-start rounded-full bg-seafoam px-3 py-1 text-[0.75rem] font-bold text-cape-slate">{g.category}</span>
            <span className="font-heading text-[1.1rem] font-bold leading-snug text-cape-slate">{g.title}</span>
            <span className="mt-1.5 text-[0.92rem]">{g.excerpt}</span>
            <span className="mt-auto pt-3 text-[0.85rem] font-black text-ocean-teal group-hover:text-cape-slate">
              Read the guide · {readingMinutes(g)} min →
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
