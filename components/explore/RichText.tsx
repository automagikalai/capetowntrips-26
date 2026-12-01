import Link from "next/link";
import { getTour } from "@/lib/tours";

const TOKEN = /(\*\*[^*]+\*\*|\[\[tour:[a-z0-9-]+\]\]|\[[^\]]+\]\([^)]+\))/g;

const linkClass =
  "font-bold text-ocean-teal underline decoration-sunbird-gold decoration-2 underline-offset-4 hover:text-cape-slate";

/**
 * Inline formatting inside any text:
 *  - **bold**
 *  - [link text](/path) or [link text](https://example.com)
 *  - [[tour:slug]]  a link to a tour, using the tour's current name from lib/tours.ts
 */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(TOKEN).map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-bold text-cape-slate">{bold[1]}</strong>;

        const tour = part.match(/^\[\[tour:([a-z0-9-]+)\]\]$/);
        if (tour) {
          const t = getTour(tour[1]);
          return t ? (
            <Link key={i} href={`/tours/${t.slug}`} className={linkClass}>{t.title}</Link>
          ) : (
            part
          );
        }

        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const external = /^https?:\/\//.test(link[2]);
          return external ? (
            <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className={linkClass}>{link[1]}</a>
          ) : (
            <Link key={i} href={link[2]} className={linkClass}>{link[1]}</Link>
          );
        }
        return part;
      })}
    </>
  );
}
