/**
 * AI Production work shown on ONE consolidated page ("AI Films & Campaigns").
 * AI_WORK below keeps the per-brand source lists; AI_COLLECTION merges them,
 * interleaving brands so no brand sits in a block, and is what the site shows.
 * Pure data (no asset imports) so prerender.tsx can read it too. Images are
 * plain paths under /public/images/ai (posters = Vimeo frame grabs, stills =
 * campaign/web frames), already WebP.
 *
 * Copy rule: only Star Cement × Star Vivaah was a commissioned job. The other
 * projects use the brand's name and products but must not claim a client,
 * a brief or a commission.
 */

export interface AIFilm {
  vimeoId: string;
  title: string;
  brand?: string; // set on the consolidated page so each tile names its brand
  vertical?: boolean; // default true (9:16); false = 16:9
}

export interface AIStillSection {
  title: string;
  images: string[];
}

export interface AIProject {
  id: string; // matches Project.id in data.ts
  brand: string;
  headline: string; // hero title
  kicker: string; // small line above the hero title
  tagline: string; // small line under the hero title
  isClient: boolean; // true only for commissioned work
  industry: string;
  hero: string;
  intro: string[];
  services: string[];
  films: AIFilm[];
  stills?: AIStillSection[];
}

const P = (id: string) => `/images/ai/posters/${id}.webp`;
const range = (prefix: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `/images/ai/stills/${prefix}-${String(from + i).padStart(3, "0")}.webp`);

const AI_WORK: AIProject[] = [
  {
    id: "star-cement-star-vivaah",
    brand: "Star Cement × Star Vivaah",
    headline: "Star Vivaah",
    kicker: "AI Film Series",
    tagline: "STAR CEMENT // SHORT-FORM AI FILM SERIES",
    isClient: true,
    industry: "Building Materials",
    hero: P("1254759191"),
    intro: [
      "A series of short AI films for Star Cement, each one built around a single moment in a family's life — from The Morning Surprise to Wake-Up Call.",
      "Every episode lands one everyday story in a single short scene, with recurring characters held consistent across the whole run. Written, generated, cut and scored as a set, the series gives Star Cement a steady stream of vertical films for its social channels.",
    ],
    services: ["Concept", "Script", "AI Production", "Character Consistency", "Edit", "Sound"],
    films: [
      { vimeoId: "1254759191", title: "The Morning Surprise" },
      { vimeoId: "1254759143", title: "The Gift Box" },
      { vimeoId: "1254758696", title: "Under the Covers" },
      { vimeoId: "1254758998", title: "Kitchen Romance" },
      { vimeoId: "1254758959", title: "Lazy Sunday" },
      { vimeoId: "1254758956", title: "The Temple Steps" },
      { vimeoId: "1254758958", title: "Yamraj on the Road" },
      { vimeoId: "1254758698", title: "The Drive" },
      { vimeoId: "1254758695", title: "Dance It Out" },
      { vimeoId: "1254758694", title: "Wake-Up Call" },
    ],
  },
  {
    id: "kataria-jewels-ai",
    brand: "Kataria Jewels",
    headline: "Kataria Jewels",
    kicker: "AI Jewellery Campaign",
    tagline: "PINK DIAMOND RING // REEL + STILLS + WEB DESIGN",
    isClient: false,
    industry: "Fine Jewellery",
    hero: "/images/ai/stills/kataria-001.webp",
    intro: [
      "A festive reel, campaign stills and a website design built around a single pink diamond ring, produced end-to-end with AI.",
      "The ring is the hero of every frame, rendered accurately in close-up and on models — including an Indian-model edit for the home market. The work extends into a full website design, from the home page and bridal collection to product detail and the shopping bag.",
    ],
    services: ["AI Production", "Art Direction", "Product Accuracy", "Web Design"],
    films: [{ vimeoId: "1254759194", title: "Pink Diamond Ring — Festive Reel" }],
    stills: [
      { title: "Campaign Stills", images: range("kataria", 1, 8) },
      { title: "Website Design", images: range("kataria", 9, 14) },
    ],
  },
  {
    id: "linen-and-linens-ai",
    brand: "Linen and Linens",
    headline: "Linen & Linens",
    kicker: "AI Fashion Reels & Stills",
    tagline: "OPAL · AMBER · CRUSHED TOP · MEADOW DRESS",
    isClient: false,
    industry: "Fashion & Apparel",
    hero: "/images/ai/stills/linen-ai-001.webp",
    intro: [
      "Linen and Linens looks taken into studio, atelier, resort and mud-house worlds with AI.",
      "The Opal and Amber co-ord sets, the crushed top with trouser and the meadow dress each get paired environments, with the garment's weave and drape kept true from frame to frame. Reels — including a bus-banner cut — sit alongside the editorial stills.",
    ],
    services: ["AI Production", "Art Direction", "Garment Consistency", "Edit"],
    films: [
      { vimeoId: "1219608779", title: "Opal Co-ord — Resort" },
      { vimeoId: "1219608770", title: "Opal Co-ord — Atelier" },
      { vimeoId: "1219608749", title: "Amber Co-ord — Studio" },
      { vimeoId: "1219608708", title: "Amber Co-ord — Home" },
      { vimeoId: "1219608788", title: "Crushed Top — Studio" },
      { vimeoId: "1219608750", title: "Crushed Top — Mud House" },
      { vimeoId: "1219608709", title: "Bus Banner" },
    ],
    stills: [
      { title: "Opal Co-ord Set", images: range("linen-ai", 1, 12) },
      { title: "Amber Co-ord Set", images: range("linen-ai", 13, 22) },
      { title: "Crushed Top with Trouser", images: range("linen-ai", 23, 32) },
      { title: "Meadow Dress", images: range("linen-ai", 33, 35) },
    ],
  },
  {
    id: "rapido-ai",
    brand: "Rapido",
    headline: "Rapido",
    kicker: "AI Commercial",
    tagline: "RAPIDO BULAO, JHANJHAT NAHI",
    isClient: false,
    industry: "Mobility",
    hero: P("1219608707"),
    intro: [
      "An AI commercial that follows an older couple and a wrapped gift through a busy metro station.",
      "Crowds, stairs, platforms and a closing train door set up a small, very human story, told in close-ups and wide station frames that feel shot on location. Scripted, storyboarded and generated shot by shot, then cut and graded like a live-action film, landing on the line Rapido Bulao, Jhanjhat Nahi.",
    ],
    services: ["Script", "Storyboard", "AI Production", "Edit", "Colour", "Sound"],
    films: [{ vimeoId: "1219608707", title: "Rapido Bulao, Jhanjhat Nahi", vertical: false }],
  },
  {
    id: "mitsubishi-electric-ai",
    brand: "Mitsubishi Electric",
    headline: "Mitsubishi Electric",
    kicker: "AI Product Film",
    tagline: "FR-XC POWER REGENERATION CONVERTER",
    isClient: false,
    industry: "Industrial Automation",
    hero: P("1254759199"),
    intro: [
      "An industrial product film that makes a power regeneration converter easy to understand.",
      "Complex engineering is explained visually — what the FR-XC does, where it sits on the factory floor and why it saves energy — in a widescreen film built for trade shows, sales decks and the web.",
    ],
    services: ["AI Production", "Motion", "Edit"],
    films: [{ vimeoId: "1254759199", title: "FR-XC Product Film", vertical: false }],
  },
  {
    id: "campa-cola-ai",
    brand: "Campa Cola",
    headline: "Campa Cola",
    kicker: "AI Product Films",
    tagline: "PRODUCT FILMS // VERTICAL",
    isClient: false,
    industry: "Beverages",
    hero: P("1219608915"),
    intro: [
      "Short AI product films with an accurate, ice-cold bottle as the star.",
      "Bold colour, condensation and motion make the product the whole story, cut tight for vertical feeds.",
    ],
    services: ["AI Production", "Art Direction", "Product Accuracy", "Edit"],
    films: [
      { vimeoId: "1219608915", title: "Product Film I" },
      { vimeoId: "1219608904", title: "Product Film II" },
    ],
    stills: [{ title: "Product Still", images: range("campa-cola", 1, 1) }],
  },
  {
    id: "atovio-pebble-ai",
    brand: "Atovio Pebble",
    headline: "Atovio Pebble",
    kicker: "AI Product Films & UGC",
    tagline: "TECH PRODUCT // ADS + UGC",
    isClient: false,
    industry: "Consumer Tech",
    hero: P("1219608950"),
    intro: [
      "Films for a pocket tech product: a hero product film, product ads and a UGC-style spot.",
      "A consistent character, Ananya, carries the ads through real-feeling Indian locations, while the product film keeps the device itself in sharp focus. Each film starts from a visual storyboard and is generated shot by shot.",
    ],
    services: ["Concept", "Storyboard", "AI Production", "Voiceover", "Edit"],
    films: [
      { vimeoId: "1219608812", title: "Tech Product Film" },
      { vimeoId: "1219608950", title: "Product Ad I" },
      { vimeoId: "1219608963", title: "Product Ad II" },
      { vimeoId: "1219608824", title: "UGC Ad" },
    ],
  },
  {
    id: "bla-bli-blu-ai",
    brand: "Bla Bli Blu",
    headline: "Bla Bli Blu",
    kicker: "AI Fragrance Films",
    tagline: "GOLDEN OUD · LOVE DRUNK · LOVE ADDICT",
    isClient: false,
    industry: "Fragrance",
    hero: P("1219608706"),
    intro: [
      "A commercial, product films and a UGC ad across Golden Oud, Love Drunk and Love Addict.",
      "Each scent gets its own mood — from warm, smoky oud to something lighter and more playful — while the bottle stays accurate in every shot.",
    ],
    services: ["AI Production", "Art Direction", "Product Accuracy", "Edit"],
    films: [
      { vimeoId: "1219608706", title: "Golden Oud — Commercial" },
      { vimeoId: "1219608872", title: "Golden Oud — Product" },
      { vimeoId: "1219608856", title: "Love Drunk — Product" },
      { vimeoId: "1219608838", title: "Love Addict — UGC Ad" },
    ],
  },
  {
    id: "uppeel-ai",
    brand: "Uppeel",
    headline: "Uppeel",
    kicker: "AI Skincare Films",
    tagline: "BODY LOTION // UGC + PRODUCT",
    isClient: false,
    industry: "Personal Care",
    hero: P("1219608941"),
    intro: [
      "A UGC-style ad and a product film for a body lotion.",
      "The UGC spot feels filmed on a phone by a real customer; the product film is clean and tactile. Both are generated end to end with AI.",
    ],
    services: ["AI Production", "Script", "Edit"],
    films: [
      { vimeoId: "1219608941", title: "Body Lotion — UGC Ad" },
      { vimeoId: "1219608921", title: "Product Film" },
    ],
  },
];

// Round-robin across brands: one item from each brand in turn.
function interleave<T>(lists: T[][]): T[] {
  const out: T[] = [];
  for (let i = 0; out.length < lists.reduce((n, l) => n + l.length, 0); i++)
    for (const l of lists) if (l[i] !== undefined) out.push(l[i]);
  return out;
}

const allFilms = AI_WORK.map((p) => p.films.map((f) => ({ ...f, brand: p.brand })));

export const AI_COLLECTION: AIProject = {
  id: "ai-films-campaigns",
  brand: "AI Films & Campaigns",
  headline: "AI Films & Campaigns",
  kicker: "AI Production",
  tagline: "COMMERCIALS // PRODUCT FILMS // UGC // FASHION // STILLS",
  isClient: false,
  industry: "FMCG, Fashion, Jewellery, Tech, Mobility, Industrial",
  hero: "/images/ai/hero-rapido.webp",
  intro: [
    "Commercials, film series, product films, UGC ads, fashion reels and campaign stills, produced end-to-end with AI across beverages, fashion, jewellery, fragrance, skincare, consumer tech, mobility and industrial brands.",
    "Every piece starts the way a live-action job does, with a script and a storyboard, then gets generated shot by shot with characters, products and garments held consistent from frame to frame, and is finished with a real edit, grade and sound mix. The work includes a ten-part film series for Star Cement × Star Vivaah alongside work featuring Rapido, Campa Cola, Mitsubishi Electric, Linen and Linens, Kataria Jewels, Atovio, Bla Bli Blu and Uppeel.",
  ],
  services: ["Concept", "Script", "Storyboard", "AI Production", "Character & Product Consistency", "UGC", "Edit", "Colour", "Sound", "Web Design"],
  films: interleave(allFilms.map((l) => l.filter((f) => f.vertical === false)))
    .concat(interleave(allFilms.map((l) => l.filter((f) => f.vertical !== false)))),
  stills: [
    {
      title: "Campaign Stills",
      images: interleave(AI_WORK.map((p) => (p.stills || []).filter((s) => s.title !== "Website Design").flatMap((s) => s.images))),
    },
    { title: "Website Design", images: AI_WORK.flatMap((p) => (p.stills || []).filter((s) => s.title === "Website Design").flatMap((s) => s.images)) },
  ],
};

export const AI_PROJECT_BY_ID = new Map([[AI_COLLECTION.id, AI_COLLECTION]]);
