/**
 * Portfolio data. Every entry is a self-initiated concept, not client work.
 *
 * To add a real film to a project, add a `film` object (see the Film type below):
 *   film: { src: "/work/amber-hour.mp4", preview: "/work/amber-hour-preview.mp4", aspect: "16/9" }
 *   film: { embed: { provider: "vimeo", id: "123456789" } }
 * The project's cover image is used as the poster. For real client work, set `concept: false`.
 */
export const categories = ["Perfume", "Food & Beverage", "Watches", "Automotive", "Beauty", "Fashion"] as const;
export type Category = (typeof categories)[number];

export type Film = {
  /** Full film: an .mp4 in /public/work or any https URL (for example Vercel Blob or a CDN). */
  src?: string;
  /** Or a Vimeo / YouTube video id. Loads only after the visitor presses play. */
  embed?: { provider: "vimeo" | "youtube"; id: string };
  /** Optional short, silent loop (.mp4, ideally under 2 MB) that plays when a card is hovered. */
  preview?: string;
  /** Frame shape of the film. Default 16/9. */
  aspect?: "16/9" | "9/16" | "1/1" | "21/9";
  /** Shown in production details, for example "30 seconds". */
  runtime?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Longer category name used on cards */
  label: string;
  concept: boolean;
  summary: string;
  overview: string;
  idea: string;
  cover: string;
  detail: string;
  coverAlt: string;
  detailAlt: string;
  film?: Film;
  production: { term: string; value: string }[];
};

const still = (name: string) => ({ cover: `/work/${name}-cover.jpg`, detail: `/work/${name}-detail.jpg` });

const production = (planned: string) => [
  { term: "Status", value: "Self-initiated concept, not commissioned by any brand" },
  { term: "Shown here", value: "Original 3D style frames" },
  { term: "Planned film", value: planned },
  { term: "Sound", value: "Original sound design, to be produced" },
];

export const projects: Project[] = [
  {
    slug: "amber-hour",
    title: "Amber Hour",
    category: "Perfume",
    label: "Luxury Perfume",
    concept: true,
    summary: "A fragrance told entirely through the way light moves across fluted glass.",
    overview:
      "A concept campaign for an unnamed eau de parfum. The aim is to make a scent feel physical on screen, using warmth, weight and slow reflection in place of a story with actors.",
    idea:
      "The last hour of daylight, held in a bottle. A single narrow light travels across the flutes, catches the liquid and leaves the room. The cap closes on the final note of the score.",
    ...still("perfume"),
    coverAlt: "Fluted glass perfume bottle with amber liquid and a gold cap against a dark backdrop",
    detailAlt: "Close view of the perfume bottle's gold collar and ribbed glass shoulder",
    production: production("30s master in 16:9, with 15s and 9:16 cut-downs"),
  },
  {
    slug: "slow-pour",
    title: "Slow Pour",
    category: "Food & Beverage",
    label: "Premium Food & Beverage",
    concept: true,
    summary: "Ice, citrus and a dark amber pour, paced to the sound of the glass.",
    overview:
      "A concept for a premium non-branded drink. It explores how texture and sound can create appetite without a table full of props or a crowded bar.",
    idea:
      "Everything happens at the speed of a good evening. Ice settles, the pour folds around it, a curl of orange peel lands beside the glass. The sound mix leads and the picture follows.",
    ...still("beverage"),
    coverAlt: "Low glass of amber drink over ice with a curl of orange peel on a black surface",
    detailAlt: "Close view of ice cubes inside the glass, edged with warm light",
    production: production("15s social film in 9:16 and 1:1"),
  },
  {
    slug: "quiet-seconds",
    title: "Quiet Seconds",
    category: "Watches",
    label: "Luxury Watches",
    concept: true,
    summary: "A macro study of a dial where the second hand sets the edit.",
    overview:
      "A concept film for a dress watch. Craft is the whole subject: the polish of the bezel, the applied indices, the stitching on the strap.",
    idea:
      "One second, examined closely. Each cut lands on a tick. The camera never shows the full watch until the final frame, after the viewer has already learned its details.",
    ...still("watch"),
    coverAlt: "Gold wristwatch with a black dial and stitched leather strap lit from the side",
    detailAlt: "Macro view of the watch's small seconds dial and gold hour markers",
    production: production("30s master in 16:9, with product-detail loops"),
  },
  {
    slug: "night-line",
    title: "Night Line",
    category: "Automotive",
    label: "Automotive",
    concept: true,
    summary: "A car revealed one highlight at a time, until the silhouette is complete.",
    overview:
      "A concept teaser for a fictional grand tourer, designed for the weeks before a vehicle is shown in full.",
    idea:
      "Black car, black room. Light draws the roofline, then the haunch, then the wheel. The audience assembles the shape themselves and the engine note arrives last.",
    ...still("automotive"),
    coverAlt: "Black sports car silhouette with a bright highlight tracing its roofline",
    detailAlt: "Side profile of the black concept car in a dark studio",
    production: production("20s teaser in 2.39:1, with 9:16 reframe"),
  },
  {
    slug: "still-ritual",
    title: "Still Ritual",
    category: "Beauty",
    label: "Beauty & Skincare",
    concept: true,
    summary: "Serum, cream and stone, composed like a quiet morning routine.",
    overview:
      "A concept for a three-product skincare range. It shows how a line can be introduced as a family while each product keeps its own moment.",
    idea:
      "Care as a ritual rather than a correction. Warm side light moves across rough stone and smooth ceramic. Products are placed one by one, in the order they are used.",
    ...still("beauty"),
    coverAlt: "Amber dropper bottle, cream jar and lotion bottle arranged on stone plinths",
    detailAlt: "Close view of the amber bottle beside the gold lid of the cream jar",
    production: production("15s range film plus one 6s clip per product"),
  },
  {
    slug: "liquid-gold",
    title: "Liquid Gold",
    category: "Fashion",
    label: "Fashion & Lifestyle",
    concept: true,
    summary: "A silk collection introduced through movement before any garment appears.",
    overview:
      "A concept opener for a seasonal fashion campaign built around fabric. It is designed to sit ahead of model or product footage.",
    idea:
      "Let the material speak first. Silk fills the frame and moves like water, the folds opening to reveal the collection's colour before its shape.",
    ...still("fashion"),
    coverAlt: "Champagne gold silk falling in deep glossy folds",
    detailAlt: "Angled close view of gold silk folds fading into soft focus",
    production: production("30s campaign opener in 16:9 and 9:16"),
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
