import Link from "next/link";
import type { Block, Section } from "@/lib/articles";
import type { Theme } from "@/lib/tours";
import { ArticleImage } from "./ArticleImage";
import { RichText } from "./RichText";
import { TourMini } from "./TourMini";

/** A photo space that sits after a section. `src` is empty until a real photo is added. */
export type Figure = { src?: string; alt: string; theme: Theme; hint: string };

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "p":
      return <p className="max-w-[68ch] text-[1.05rem]"><RichText text={block.text} /></p>;
    case "h3":
      return <h3 className="mt-2 text-[1.3rem]">{block.text}</h3>;
    case "ul":
      return (
        <ul className="max-w-[68ch] space-y-3 text-[1.05rem]">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7rem] size-2 shrink-0 rounded-full bg-sunbird-gold" />
              <span><RichText text={item} /></span>
            </li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol className="max-w-[68ch] space-y-3 text-[1.05rem]">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-3.5">
              <span aria-hidden="true" className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full bg-ocean-teal text-[0.85rem] font-extrabold text-white">{i + 1}</span>
              <span><RichText text={item} /></span>
            </li>
          ))}
        </ol>
      );
    case "tip":
      return (
        <aside className="max-w-[68ch] rounded-card border border-line border-l-4 border-l-ocean-teal bg-white p-5">
          <p className="mb-1 font-heading text-[1rem] font-bold text-cape-slate">Local tip: {block.title}</p>
          <p className="text-[0.98rem]"><RichText text={block.text} /></p>
        </aside>
      );
    case "help":
      return (
        <aside className="max-w-[68ch] rounded-card border border-seafoam bg-seafoam/35 p-5 sm:p-6">
          <p className="mb-1.5 font-heading text-[1.05rem] font-bold text-cape-slate">{block.title}</p>
          <p className="text-[0.98rem] text-cape-slate!"><RichText text={block.text} /></p>
          {block.tour && <TourMini slug={block.tour} />}
          {block.cta && (
            <Link href={block.cta.href} className="mt-3 inline-block font-black text-ocean-teal underline decoration-sunbird-gold decoration-2 underline-offset-4 hover:text-cape-slate">
              {block.cta.label} →
            </Link>
          )}
        </aside>
      );
    case "source":
      return (
        <p className="max-w-[68ch] text-[0.85rem]">
          Source:{" "}
          <a href={block.href} target="_blank" rel="noopener noreferrer" className="font-bold text-ocean-teal underline decoration-sunbird-gold decoration-2 underline-offset-4 hover:text-cape-slate">
            {block.label}
          </a>{" "}
          (checked {block.checked})
        </p>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-card border border-line bg-white">
          <table className="w-full min-w-[560px] border-collapse text-left text-[0.95rem]">
            <thead>
              <tr className="bg-shell">
                {block.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 font-heading text-[0.8rem] font-bold uppercase tracking-[0.08em] text-ocean-teal">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row[0]} className="border-t border-line align-top">
                  {row.map((cell, i) => (
                    <td key={i} className={`px-4 py-3 ${i === 0 ? "font-bold text-cape-slate" : ""}`}><RichText text={cell} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function ArticleBody({ sections, figures = {} }: { sections: Section[]; figures?: Record<string, Figure> }) {
  return (
    <div className="space-y-14">
      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="scroll-mt-28">
          <h2 id={`${s.id}-h`} className="mb-5 text-[clamp(1.6rem,3vw,2.15rem)]">{s.heading}</h2>
          <div className="space-y-5">
            {s.blocks.map((b, i) => (
              <BlockView key={i} block={b} />
            ))}
          </div>
          {figures[s.id] && (
            <figure className="mt-10">
              <div className="relative aspect-[3/2] overflow-hidden rounded-photo bg-seafoam">
                <ArticleImage
                  src={figures[s.id].src}
                  alt={figures[s.id].alt}
                  theme={figures[s.id].theme}
                  hint={figures[s.id].hint}
                  sizes="(max-width: 800px) 100vw, 760px"
                />
              </div>
            </figure>
          )}
        </section>
      ))}
    </div>
  );
}
