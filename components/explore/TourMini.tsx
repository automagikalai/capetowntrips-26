import Link from "next/link";
import { TourImage } from "@/components/tour/TourImage";
import { formatRand, site } from "@/lib/site";
import { getTourImages } from "@/lib/tour-images";
import { getTour } from "@/lib/tours";

/** A compact tour card (photo, name, price) that links to the real tour page. */
export function TourMini({ slug }: { slug: string }) {
  const tour = getTour(slug);
  if (!tour) return null;
  const { hero, heroAlt } = getTourImages(slug);
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group mt-4 flex items-stretch overflow-hidden rounded-2xl border border-line bg-white transition hover:shadow-lift"
    >
      <div className="relative w-[34%] min-w-[110px] max-w-[170px] shrink-0 bg-seafoam">
        <TourImage src={hero} slug={tour.slug} theme={tour.theme} alt={heroAlt ?? tour.title} sizes="170px" />
      </div>
      <div className="flex flex-col justify-center gap-0.5 p-4">
        <span className="text-[0.72rem] font-black uppercase tracking-[0.12em] text-ocean-teal">{tour.category}</span>
        <span className="font-heading text-[1.05rem] font-bold leading-snug text-cape-slate">{tour.title}</span>
        <span className="text-[0.85rem]">
          from {formatRand(tour.price)} {site.priceBasis}
        </span>
        <span className="mt-1 text-[0.85rem] font-black text-ocean-teal group-hover:text-cape-slate">View the tour →</span>
      </div>
    </Link>
  );
}
