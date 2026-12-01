import Image from "next/image";
import { PlaceholderArt } from "@/components/tour/PlaceholderArt";
import { showPlaceholders } from "@/lib/site";
import type { Theme } from "@/lib/tours";

/** Hero photo if one exists in public/images/explore/<slug>/, otherwise an illustrated placeholder. */
export function ArticleImage({ src, alt, theme, sizes, className = "", preload, hint }: { src?: string; alt: string; theme: Theme; sizes: string; className?: string; preload?: boolean; hint?: string }) {
  if (src) return <Image src={src} alt={alt} fill sizes={sizes} preload={preload} className={`object-cover ${className}`} />;
  return (
    <div aria-hidden="true" className={`absolute inset-0 ${className}`}>
      <PlaceholderArt theme={theme} />
      {showPlaceholders && (
        <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1 text-[0.7rem] font-bold text-cape-slate">
          {process.env.NODE_ENV !== "production" && hint ? hint : "Photo coming soon"}
        </span>
      )}
    </div>
  );
}
