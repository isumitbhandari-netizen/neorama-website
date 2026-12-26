/**
 * AI Production work, shown all on one page inside the "AI Production" portfolio
 * filter (AIWorkGallery), the same way the Social Media filter shows its reels:
 * no cards to click into. Each work = a short line of copy + its films and stills.
 * Images are plain paths under /public/images/ai (already WebP). Khan Saheb and
 * Golden Mirror stills are added by AIWorkGallery from src/assets via glob.
 *
 * Copy rule: only Star Cement × Star Vivaah was a commissioned job. The rest use
 * the brand's name and products but must not claim a client, brief or commission.
 */

export interface AIFilm {
  vimeoId: string;
  title: string;
  poster?: string; // defaults to /images/ai/posters/<vimeoId>.webp
  vertical?: boolean; // default true (9:16); false = 16:9
}

export interface AIWork {
  id: string;
  brand: string;
  format: string; // small label, e.g. "AI film series"
  line: string; // one or two sentences beside the work
  films: AIFilm[];
  stills?: string[];
  stillsGlob?: "khan-saheb" | "golden-mirror"; // stills come from src/assets
}

const range = (prefix: string, from: number, to: number) =>
  Array.from({ length: to - from + 1 }, (_, i) => `/images/ai/stills/${prefix}-${String(from + i).padStart(3, "0")}.webp`);

export const AI_WORK: AIWork[] = [
  {
    id: "star-cement-star-vivaah",
    brand: "Star Cement × Star Vivaah",
    format: "AI film series",
    line: "A series of short AI films for Star Cement, each built around one moment in a family's life, with the same characters held consistent across every episode.",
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
    id: "golden-mirror",
    brand: "Golden Mirror",
    format: "AI fashion brand · film + editorial",
    line: "A luxury fashion brand built entirely with AI: one model, one indigo and rust jacquard co-ord and a peacock motif, held consistent across a vertical film and an editorial set.",
    films: [{ vimeoId: "1209790393", title: "Launch film", poster: "/images/ai/posters/1254759304.webp" }],
    stillsGlob: "golden-mirror",
  },
  {
    id: "rapido",
    brand: "Rapido",
    format: "AI commercial",
    line: "An older couple and a wrapped gift move through a busy metro station, scripted, storyboarded and generated shot by shot, then cut and graded like live action.",
    films: [{ vimeoId: "1219608707", title: "Rapido Bulao, Jhanjhat Nahi", poster: "/images/ai/hero-rapido.webp", vertical: false }],
  },
  {
    id: "khan-saheb",
    brand: "Khan Saheb",
    format: "AI menswear brand · content, design, web",
    line: "A complete menswear house imagined with AI: wedding, business and bespoke lines photographed without a single shoot, plus a full digital flagship store.",
    films: [],
    stillsGlob: "khan-saheb",
  },
  {
    id: "kataria-jewels",
    brand: "Kataria Jewels",
    format: "AI jewellery · reel, stills, web",
    line: "A pink diamond ring as the hero of a festive reel, campaign stills on models and a full website design.",
    films: [{ vimeoId: "1254759194", title: "Festive reel" }],
    stills: range("kataria", 1, 14),
  },
  {
    id: "linen-and-linens",
    brand: "Linen and Linens",
    format: "AI fashion · reels + stills",
    line: "Four looks taken into studio, atelier, resort and mud-house worlds, with the weave and drape of each garment kept true from frame to frame.",
    films: [
      { vimeoId: "1219608779", title: "Opal co-ord · resort" },
      { vimeoId: "1219608770", title: "Opal co-ord · atelier" },
      { vimeoId: "1219608749", title: "Amber co-ord · studio" },
      { vimeoId: "1219608708", title: "Amber co-ord · home" },
      { vimeoId: "1219608788", title: "Crushed top · studio" },
      { vimeoId: "1219608750", title: "Crushed top · mud house" },
      { vimeoId: "1219608709", title: "Bus banner" },
    ],
    stills: range("linen-ai", 1, 35),
  },
  {
    id: "mitsubishi-electric",
    brand: "Mitsubishi Electric",
    format: "AI product film",
    line: "A widescreen film that explains the FR-XC power regeneration converter visually: what it does, where it sits and why it saves energy.",
    films: [{ vimeoId: "1254759199", title: "FR-XC product film", vertical: false }],
  },
  {
    id: "campa-cola",
    brand: "Campa Cola",
    format: "AI product films",
    line: "Short vertical product films with an accurate, ice-cold bottle as the whole story.",
    films: [
      { vimeoId: "1219608915", title: "Product film" },
      { vimeoId: "1219608904", title: "Product film" },
    ],
    stills: range("campa-cola", 1, 1),
  },
  {
    id: "atovio-pebble",
    brand: "Atovio Pebble",
    format: "AI product films · UGC",
    line: "A pocket tech product carried by one consistent character through real-feeling Indian locations, plus a hero product film.",
    films: [
      { vimeoId: "1219608812", title: "Product film" },
      { vimeoId: "1219608950", title: "Product ad" },
      { vimeoId: "1219608963", title: "Product ad" },
      { vimeoId: "1219608824", title: "UGC ad" },
    ],
  },
  {
    id: "bla-bli-blu",
    brand: "Bla Bli Blu",
    format: "AI fragrance films",
    line: "Golden Oud, Love Drunk and Love Addict, each with its own mood, with the bottle accurate in every shot.",
    films: [
      { vimeoId: "1219608706", title: "Golden Oud · commercial" },
      { vimeoId: "1219608872", title: "Golden Oud · product" },
      { vimeoId: "1219608856", title: "Love Drunk · product" },
      { vimeoId: "1219608838", title: "Love Addict · UGC ad" },
    ],
  },
  {
    id: "uppeel",
    brand: "Uppeel",
    format: "AI skincare films",
    line: "A UGC ad that feels shot on a phone by a real customer, and a clean, tactile product film.",
    films: [
      { vimeoId: "1219608941", title: "UGC ad" },
      { vimeoId: "1219608921", title: "Product film" },
    ],
  },
];
