/**
 * Explore articles: types, the list of articles, and small helpers.
 * Each article's words live in its own file in lib/explore/.
 * To add an article: create lib/explore/<slug>.ts, then import it and add it to `articles` below.
 */
import type { Theme } from "./tours";
import { itinerary } from "./explore/3-days-in-cape-town-itinerary";
import { safety } from "./explore/is-cape-town-safe-for-tourists";
import { longWeekend } from "./explore/cape-town-long-weekend-for-south-africans";

/**
 * Inline formatting inside any text: **bold** and [link text](/path).
 */
export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "tip"; title: string; text: string }
  | { type: "help"; title: string; text: string; cta?: { label: string; href: string }; tour?: string }
  | { type: "source"; label: string; href: string; checked: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type Section = { id: string; heading: string; blocks: Block[] };

export type AuthorKey = "glen" | "ryan";

/** One named author per guide. Bios use only facts from the About page. */
export const authors: Record<AuthorKey, { name: string; role: string; bio: string }> = {
  glen: {
    name: "Glen Manning",
    role: "Founder and guide",
    bio: "Glen founded Cape Town Trips to share his knowledge of the Cape. A retired lawyer, he is also an author and blogger, and has been lucky enough to attend four FIFA World Cups.",
  },
  ryan: {
    name: "Ryan Manning",
    role: "Co-pilot and local insider",
    bio: "Ryan is a co-pilot and local insider at Cape Town Trips, and a musician in the Durban rock band Nemesis. He enjoys helping guests feel less like tourists and more like friends along for the ride.",
  },
};

export type Article = {
  slug: string;
  /** Who wrote it: one person per guide */
  author: AuthorKey;
  /** Show the full "please note" box at the top (used on the safety guide) */
  topNotice?: boolean;
  /** The H1 on the page */
  title: string;
  /** The <title> tag, brand included, about 60 characters */
  seoTitle: string;
  /** The search-result blurb, about 120 to 155 characters */
  metaDescription: string;
  /** One line shown on the Explore page card */
  excerpt: string;
  category: string;
  /** ISO dates, e.g. 2026-11-28 */
  published: string;
  updated: string;
  /** Direct, quotable answer shown at the top (about 50 words) */
  intro: string;
  keyPoints: string[];
  sections: Section[];
  faqs: { q: string; a: string }[];
  /** Tour slugs to feature at the end */
  tourSlugs: string[];
  /** Other article slugs to suggest */
  related: string[];
  /** Colour scene used until a real hero photo is added */
  theme: Theme;
  /** Describe the hero photo once you have it */
  imageAlt: string;
  /**
   * Two more photo spaces inside the article. Each appears after the section named in `after`.
   * `idea` is what to photograph; `alt` is the fallback description if the file name isn't descriptive.
   */
  inlineImages: { after: string; idea: string; alt: string }[];
};

export const articles: Article[] = [itinerary, safety, longWeekend];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

const blockText = (b: Block): string =>
  b.type === "p" || b.type === "h3"
    ? b.text
    : b.type === "ul" || b.type === "ol"
      ? b.items.join(" ")
      : b.type === "tip" || b.type === "help"
        ? `${b.title} ${b.text}`
        : b.type === "source"
          ? `Source ${b.label}`
          : [...b.head, ...b.rows.flat()].join(" ");

/** Words in the whole article (used for reading time) */
export function articleWords(a: Article) {
  const text = [
    a.intro,
    ...a.keyPoints,
    ...a.sections.flatMap((s) => [s.heading, ...s.blocks.map(blockText)]),
    ...a.faqs.flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*/g, "").split(/\s+/).filter(Boolean).length;
}

export const readingMinutes = (a: Article) => Math.max(1, Math.round(articleWords(a) / 200));

/**
 * Guides that feature a tour: any article that links to the tour's page or lists it in `tourSlugs`.
 * Used to show "Guides to help you plan" on each tour page, with no extra setup.
 */
export function articlesForTour(tourSlug: string) {
  const mention = new RegExp(`(?:/tours/|tour:|"tour":")${tourSlug}(?![\\w-])`);
  return articles.filter((a) => a.tourSlugs.includes(tourSlug) || mention.test(JSON.stringify(a)));
}
