import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import { Play, X, ChevronLeft, ChevronRight } from "lucide-react";
import { AI_WORK, type AIFilm, type AIWork } from "../aiProjects";

// All AI Production work on one page, shown inside the "AI Production" portfolio
// filter like SocialMediaGallery: each work has a short line beside it and its
// films (tap to play) and stills (tap to enlarge) right there, no case study.

const byNumber = (glob: Record<string, string>) =>
  Object.entries(glob)
    .sort((a, b) => Number(a[0].match(/_(\d+)\.webp$/)?.[1] ?? 0) - Number(b[0].match(/_(\d+)\.webp$/)?.[1] ?? 0))
    .map((e) => e[1]);

const GLOBS: Record<NonNullable<AIWork["stillsGlob"]>, string[]> = {
  "khan-saheb": [
    ...byNumber(import.meta.glob("../assets/images/ks_content_*.webp", { eager: true, import: "default" }) as Record<string, string>),
    ...byNumber(import.meta.glob("../assets/images/ks_design_*.webp", { eager: true, import: "default" }) as Record<string, string>),
  ],
  "golden-mirror": byNumber(import.meta.glob("../assets/images/gm_[0-9]*.webp", { eager: true, import: "default" }) as Record<string, string>),
};

const stillsOf = (w: AIWork) => (w.stillsGlob ? GLOBS[w.stillsGlob] : w.stills || []);
const posterOf = (f: AIFilm) => f.poster || `/images/ai/posters/${f.vimeoId}.webp`;

export default function AIWorkGallery() {
  const [film, setFilm] = useState<{ work: AIWork; index: number } | null>(null);
  const [photo, setPhoto] = useState<{ images: string[]; index: number; brand: string } | null>(null);

  const stepFilm = (d: number) =>
    setFilm((s) => (s ? { ...s, index: (s.index + d + s.work.films.length) % s.work.films.length } : s));
  const stepPhoto = (d: number) =>
    setPhoto((s) => (s ? { ...s, index: (s.index + d + s.images.length) % s.images.length } : s));

  useEffect(() => {
    if (!film && !photo) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setFilm(null); setPhoto(null); }
      if (e.key === "ArrowRight") film ? stepFilm(1) : stepPhoto(1);
      if (e.key === "ArrowLeft") film ? stepFilm(-1) : stepPhoto(-1);
    };
    window.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = ""; };
  }, [film, photo]);

  const current = film ? film.work.films[film.index] : null;

  return (
    <div className="mt-12 md:mt-16 space-y-20 md:space-y-28">
      {AI_WORK.map((w) => {
        const stills = stillsOf(w);
        const wide = w.films.filter((f) => f.vertical === false);
        const tall = w.films.filter((f) => f.vertical !== false);
        return (
          <section key={w.id} id={`ai-${w.id}`} className="scroll-mt-32 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 border-t border-soft-gray pt-8">
            <div className="lg:col-span-3">
              <div className="lg:sticky lg:top-28 space-y-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#3079D8] font-bold block">{w.format}</span>
                <h3 className="font-display text-2xl md:text-3xl font-black tracking-tight text-on-surface leading-none">{w.brand}</h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-sm">{w.line}</p>
              </div>
            </div>

            <div className="lg:col-span-9 space-y-4 min-w-0">
              {wide.length > 0 && (
                <div className={`grid gap-4 ${wide.length > 1 ? "md:grid-cols-2" : ""}`}>
                  {wide.map((f) => (
                    <FilmTile key={f.vimeoId} film={f} brand={w.brand} onClick={() => setFilm({ work: w, index: w.films.indexOf(f) })} />
                  ))}
                </div>
              )}
              {tall.length > 0 && (
                <div className={`grid gap-3 md:gap-4 ${tall.length === 1 ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"}`}>
                  {tall.map((f) => (
                    <FilmTile key={f.vimeoId} film={f} brand={w.brand} onClick={() => setFilm({ work: w, index: w.films.indexOf(f) })} />
                  ))}
                </div>
              )}
              {stills.length > 0 && (
                <div className="flex gap-3 overflow-x-auto pb-2 snap-x [scrollbar-width:thin]">
                  {stills.map((src, k) => (
                    <button
                      key={src}
                      onClick={() => setPhoto({ images: stills, index: k, brand: w.brand })}
                      className="shrink-0 snap-start h-56 md:h-72 rounded-xl overflow-hidden bg-neutral-100 cursor-zoom-in group"
                      aria-label={`Open ${w.brand} still ${k + 1}`}
                    >
                      <img src={src} alt={`${w.brand} — AI still by Neorama Studios`} loading="lazy" className="h-full w-auto object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {createPortal(
        <AnimatePresence>
          {current && film && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-black/95 flex items-center justify-center"
              onClick={() => setFilm(null)}
            >
              <button onClick={() => setFilm(null)} className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10" aria-label="Close">
                <X size={16} className="text-white" />
              </button>
              {film.work.films.length > 1 && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); stepFilm(-1); }} className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10" aria-label="Previous">
                    <ChevronLeft size={20} className="text-white" />
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); stepFilm(1); }} className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10" aria-label="Next">
                    <ChevronRight size={20} className="text-white" />
                  </button>
                </>
              )}
              <div className={`flex flex-col items-center gap-4 w-full px-16 md:px-0 ${current.vertical === false ? "max-w-5xl" : "max-w-sm"}`} onClick={(e) => e.stopPropagation()}>
                <div className="relative w-full rounded-2xl overflow-hidden bg-neutral-900" style={{ aspectRatio: current.vertical === false ? "16/9" : "9/16", maxHeight: "80vh" }}>
                  <iframe
                    key={current.vimeoId}
                    src={`https://player.vimeo.com/video/${current.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&color=3079D8`}
                    className="absolute inset-0 w-full h-full"
                    frameBorder="0"
                    allow="autoplay; fullscreen; picture-in-picture"
                    allowFullScreen
                    title={`${film.work.brand} — ${current.title}`}
                  />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/80 font-bold text-center">
                  <span className="text-[#3079D8]">{current.brand ?? film.work.brand}</span> · {current.title}
                </p>
              </div>
            </motion.div>
          )}
          {photo && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 z-[80] bg-black flex items-center justify-center"
              onClick={() => setPhoto(null)}
            >
              <button onClick={() => setPhoto(null)} className="absolute top-5 right-5 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10" aria-label="Close">
                <X size={16} className="text-white" />
              </button>
              <button onClick={(e) => { e.stopPropagation(); stepPhoto(-1); }} className="absolute left-4 md:left-8 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10" aria-label="Previous">
                <ChevronLeft size={20} className="text-white" />
              </button>
              <img src={photo.images[photo.index]} alt={`${photo.brand} — AI still`} className="max-h-[92vh] max-w-[92vw] w-auto h-auto rounded-lg" onClick={(e) => e.stopPropagation()} />
              <button onClick={(e) => { e.stopPropagation(); stepPhoto(1); }} className="absolute right-4 md:right-8 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10" aria-label="Next">
                <ChevronRight size={20} className="text-white" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
}

function FilmTile({ film, brand, onClick }: { film: AIFilm; brand: string; onClick: () => void; key?: string }) {
  return (
    <button
      onClick={onClick}
      className="group relative w-full rounded-xl overflow-hidden bg-neutral-900 text-left"
      style={{ aspectRatio: film.vertical === false ? "16/9" : "9/16" }}
      aria-label={`Play ${brand} — ${film.title}`}
    >
      <img src={posterOf(film)} alt={`${brand} — ${film.title}`} loading="lazy" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-11 h-11 rounded-full bg-white/15 border border-white/40 backdrop-blur-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
          <Play size={15} className="text-white translate-x-0.5" fill="currentColor" />
        </div>
      </div>
      <span className="absolute bottom-0 left-0 right-0 p-2.5 font-mono text-[8px] uppercase tracking-widest text-white/90 font-bold leading-snug">
        {film.brand && <span className="block text-[#7fb2ff]">{film.brand}</span>}
        {film.title}
      </span>
    </button>
  );
}
