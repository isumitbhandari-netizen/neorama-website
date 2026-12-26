import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ChevronLeft, ChevronRight, X, Maximize2, ChevronDown, ArrowRight, Play } from "lucide-react";
import type { AIProject } from "../aiProjects";

// Shared case-study page for the AI Production projects in src/aiProjects.ts.
// Same layout language as MonarqueCaseStudy: hero, overview, films grid,
// stills masonry, specifications, CTA, related AI projects.

interface Props {
  project: AIProject;
  onClose: () => void;
  onRequestContact?: () => void;
  onSelectProjectById: (id: string) => void;
  related?: { id: string; title: string; tag: string; img: string }[];
}

export default function AIProjectCaseStudy({ project: p, onClose, onRequestContact, onSelectProjectById, related = [] }: Props) {
  const stills = (p.stills || []).flatMap((s) => s.images);
  const tall = p.films.filter((f) => f.vertical !== false);
  const wide = p.films.filter((f) => f.vertical === false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  const [openFilm, setOpenFilm] = useState<number | null>(null);
  const [scrollY, setScrollY] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const container = wrapperRef.current;
    const handleScroll = () => { if (container) setScrollY(container.scrollTop); };
    container?.addEventListener("scroll", handleScroll);
    return () => container?.removeEventListener("scroll", handleScroll);
  }, []);

  const next = () => setPhotoIndex((i) => (i + 1) % stills.length);
  const prev = () => setPhotoIndex((i) => (i - 1 + stills.length) % stills.length);
  const stepFilm = (d: number) => setOpenFilm((i) => (i === null ? i : (i + d + p.films.length) % p.films.length));

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightboxOpen) { setLightboxOpen(false); return; }
        if (openFilm !== null) { setOpenFilm(null); return; }
        onClose();
      }
      if (lightboxOpen) {
        if (e.key === "ArrowRight") next();
        if (e.key === "ArrowLeft") prev();
      }
      if (openFilm !== null) {
        if (e.key === "ArrowRight") stepFilm(1);
        if (e.key === "ArrowLeft") stepFilm(-1);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [lightboxOpen, photoIndex, openFilm]);

  const handleTouchStart = (e: React.TouchEvent) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(delta) > 50) delta > 0 ? next() : prev();
    touchStartX.current = null;
  };

  const goToProject = (id: string) => {
    onClose();
    setTimeout(() => onSelectProjectById(id), 180);
  };

  const film = openFilm !== null ? p.films[openFilm] : null;
  const filmCard = (f: (typeof p.films)[number]) => (
    <motion.div
      key={f.vimeoId}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6 }}
      onClick={() => setOpenFilm(p.films.indexOf(f))}
      className="group relative cursor-pointer rounded-xl overflow-hidden bg-neutral-900 shadow-sm"
      style={{ aspectRatio: f.vertical === false ? "16/9" : "9/16" }}
    >
      <img
        src={`/images/ai/posters/${f.vimeoId}.webp`}
        alt={`${f.brand ?? p.brand} — ${f.title}`}
        className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-[1.05]"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-12 h-12 rounded-full bg-white/15 border border-white/40 backdrop-blur-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-white/25">
          <Play size={16} className="text-white translate-x-0.5" fill="currentColor" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 p-3">
        {f.brand && <p className="font-mono text-[7.5px] uppercase tracking-widest text-[#7fb2ff] font-black leading-snug">{f.brand}</p>}
        <p className="font-mono text-[8px] uppercase tracking-widest text-white/90 font-bold leading-snug">{f.title}</p>
      </div>
    </motion.div>
  );

  let offset = 0;

  return (
    <div
      ref={wrapperRef}
      className="fixed inset-0 z-50 bg-white text-neutral-900 overflow-y-auto selection:bg-neutral-900 selection:text-white"
      style={{ scrollBehavior: "smooth" }}
    >
      {/* FLOATING EXIT */}
      <div className="fixed top-8 left-6 md:left-12 z-50 mix-blend-difference">
        <button
          onClick={onClose}
          className="group flex items-center gap-3 px-5 py-2.5 rounded-full bg-white text-neutral-950 font-mono text-[10px] uppercase font-black tracking-widest shadow-2xl border border-neutral-200/50 hover:bg-black hover:text-white transition-all duration-300 hover:scale-[1.03] cursor-pointer"
        >
          <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
          <span>Exit Case Study</span>
        </button>
      </div>

      {/* HERO */}
      <section className="relative w-full h-[95vh] flex items-center justify-center overflow-hidden select-none bg-black">
        <div
          className="absolute inset-0 w-full h-full"
          style={{ transform: `translateY(${scrollY * 0.25}px)`, opacity: 1 - Math.min(scrollY / 800, 0.75) }}
        >
          <img src={p.hero} alt={`${p.brand} — AI production by Neorama Studios`} className="w-full h-full object-cover brightness-[0.6] contrast-[1.05]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/30" />
        </div>
        <div className="relative z-10 text-center text-white max-w-5xl px-6 pointer-events-none">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }} className="flex items-center justify-center gap-3 mb-5">
            <span className="h-[2px] w-8 bg-white" />
            <span className="font-mono text-[10px] md:text-xs uppercase tracking-[0.4em] text-white/95 font-bold">{p.kicker}</span>
            <span className="h-[2px] w-8 bg-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.0, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-4xl sm:text-6xl md:text-8xl font-black text-white tracking-tighter uppercase leading-none mb-6"
          >
            {p.headline}
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.1, delay: 0.5 }} className="font-mono text-[10px] sm:text-xs tracking-[0.3em] text-neutral-300 font-bold uppercase">
            {p.tagline}
          </motion.p>
        </div>
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-white/60 text-[8px] font-mono uppercase tracking-[0.2em] font-extrabold cursor-pointer"
          onClick={() => document.getElementById("ai-overview-sec")?.scrollIntoView({ behavior: "smooth" })}
        >
          <span>Scroll to Explore</span>
          <ChevronDown size={14} className="animate-bounce text-white/70" />
        </div>
      </section>

      {/* OVERVIEW */}
      <section id="ai-overview-sec" className="bg-white py-24 md:py-36 max-w-7xl mx-auto px-6 md:px-12 border-b border-neutral-100">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          <div className="lg:col-span-5 space-y-8">
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-[0.25em] font-black block">AI PRODUCTION //</span>
            <h2 className="font-display text-3xl md:text-5xl font-black text-neutral-900 uppercase tracking-tighter leading-none">
              Project <br /> Overview
            </h2>
            <div className="pt-8 grid grid-cols-2 gap-y-6 gap-x-4 border-t border-neutral-150">
              <div>
                <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest font-black">Deliverables //</p>
                <p className="font-sans text-xs font-bold text-neutral-800">{p.films.length} AI Films{stills.length ? `, ${stills.length} Stills` : ""}</p>
              </div>
              <div>
                <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest font-black">Category //</p>
                <p className="font-sans text-xs font-bold text-neutral-800">AI Production</p>
              </div>
              <div>
                <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest font-black">Industry //</p>
                <p className="font-sans text-xs font-bold text-neutral-800">{p.industry}</p>
              </div>
              <div>
                <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest font-black">Year //</p>
                <p className="font-sans text-xs font-bold text-neutral-800">2026</p>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <p className="text-neutral-700 leading-relaxed font-sans font-medium text-[15px]">{p.intro[0]}</p>
            {p.intro[1] && <p className="text-neutral-600 leading-relaxed font-sans text-xs sm:text-sm">{p.intro[1]}</p>}
          </div>
        </div>
      </section>

      {/* FILMS */}
      <section className="bg-neutral-50/60 py-16 md:py-24 px-6 md:px-12 border-b border-neutral-100">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-[0.3em] font-black block">AI FILMS // {p.films.length} FILMS</span>
            <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-neutral-900">
              {p.films.length > 1 ? "The Films" : "The Film"}
            </h3>
            <div className="w-16 h-[2px] bg-neutral-900 mx-auto" />
          </div>
          {wide.length > 0 && (
            <div className={`grid gap-5 mx-auto ${wide.length > 1 ? "md:grid-cols-2" : "max-w-4xl"}`}>{wide.map(filmCard)}</div>
          )}
          {tall.length > 0 && (
            <div
              className={`grid gap-4 md:gap-5 mx-auto ${
                tall.length === 1 ? "grid-cols-1 max-w-[300px]" : tall.length === 2 ? "grid-cols-2 max-w-[600px]" : tall.length <= 4 ? "grid-cols-2 md:grid-cols-4 max-w-5xl" : "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
              }`}
            >
              {tall.map(filmCard)}
            </div>
          )}
        </div>
      </section>

      {/* STILLS */}
      {p.stills && p.stills.length > 0 && (
        <section className="bg-white py-16 px-6 md:px-12 max-w-7xl mx-auto space-y-14">
          {p.stills.map((sec) => {
            const start = offset;
            offset += sec.images.length;
            return (
              <div key={sec.title} className="space-y-8">
                <div className="text-center space-y-3">
                  <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-[0.3em] font-black block">AI STILLS // {sec.images.length} FRAMES</span>
                  <h3 className="font-display text-2xl md:text-3xl font-extrabold uppercase tracking-tight text-neutral-900">{sec.title}</h3>
                  <div className="w-16 h-[2px] bg-neutral-900 mx-auto" />
                </div>
                <div className={`gap-5 md:gap-6 ${sec.images.length === 1 ? "max-w-xl mx-auto" : "columns-1 sm:columns-2 lg:columns-3"}`}>
                  {sec.images.map((img, k) => (
                    <motion.div
                      key={img}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.6 }}
                      onClick={() => { setPhotoIndex(start + k); setLightboxOpen(true); }}
                      className="mb-5 md:mb-6 break-inside-avoid group cursor-zoom-in relative rounded-xl overflow-hidden shadow-sm"
                    >
                      <img src={img} alt={`${p.brand} — ${sec.title}, AI production by Neorama Studios`} className="w-full h-auto block" loading="lazy" />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/14 transition-colors duration-300" />
                      <div className="absolute bottom-4 right-4 p-2 rounded-full bg-white text-neutral-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Maximize2 size={13} />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* SPECIFICATIONS */}
      <section className="bg-neutral-50/50 py-24 md:py-32 border-y border-neutral-100">
        <div className="max-w-4xl mx-auto px-6">
          <div className="border border-neutral-200 rounded-3xl p-8 md:p-14 space-y-10 bg-white relative">
            <h3 className="font-display font-black text-2xl uppercase tracking-tight text-neutral-900 border-b border-neutral-100 pb-5">Project Specifications</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Assets Delivered //</span>
                <p className="font-sans text-[15px] font-extrabold text-neutral-900">{p.films.length} AI Films{stills.length ? `, ${stills.length} Stills` : ""}</p>
              </div>
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Industry //</span>
                <p className="font-sans text-[14px] text-neutral-800 font-semibold">{p.industry}</p>
              </div>
              <div className="md:col-span-2 space-y-3 pt-6 border-t border-neutral-100">
                <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-widest font-bold block">Services //</span>
                <div className="flex flex-wrap gap-2 pt-1">
                  {p.services.map((s) => (
                    <span key={s} className="bg-neutral-50 text-neutral-800 font-mono text-[10.5px] font-bold tracking-tight px-3 py-1.5 rounded-lg border border-neutral-200/60 inline-flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-neutral-900" />
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-16 md:py-20 px-6 border-t border-neutral-100">
        <div className="max-w-3xl mx-auto text-center space-y-5">
          <span className="font-mono text-[10px] text-neutral-400 uppercase tracking-[0.3em] font-black block">AI Production</span>
          <h3 className="font-display text-2xl md:text-4xl font-black uppercase tracking-tight text-neutral-900 leading-none">Want AI Films for Your Brand?</h3>
          <p className="font-sans text-sm text-neutral-500 max-w-lg mx-auto leading-relaxed">
            We produce AI commercials, product films, UGC ads and campaign stills — with your product and characters held consistent from shot to shot. Tell us what you're launching.
          </p>
          <div className="pt-2">
            <button
              onClick={() => onRequestContact?.()}
              className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-neutral-950 text-white font-mono text-[11px] uppercase font-black tracking-widest hover:bg-[#3079D8] transition-all duration-300 hover:scale-[1.03] cursor-pointer"
            >
              Start a Project
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 && (
      <section className="bg-neutral-950 py-24 md:py-36 text-white overflow-hidden relative">
        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="space-y-3 mb-16">
            <span className="font-mono text-xs text-[#3079D8] uppercase tracking-[0.25em] font-black block">MORE AI PRODUCTION //</span>
            <h2 className="font-display text-2xl md:text-4xl font-extrabold uppercase tracking-tight">Related Projects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {related.map((rel) => (
              <div
                key={rel.id}
                onClick={() => goToProject(rel.id)}
                className="group relative rounded-xl overflow-hidden bg-neutral-900 aspect-[4/3] cursor-pointer shadow-xl flex flex-col justify-end p-6"
              >
                <div className="absolute inset-0">
                  <img src={rel.img} alt={rel.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-65 transition-opacity duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                </div>
                <div className="relative z-10 space-y-2 text-left">
                  <span className="bg-white/15 text-white/90 border border-white/20 font-mono text-[8px] uppercase px-2 py-0.5 rounded tracking-widest font-black">{rel.tag}</span>
                  <h3 className="font-display font-extrabold uppercase text-xs md:text-sm text-white tracking-wide group-hover:text-[#3079D8] transition-colors leading-tight">{rel.title}</h3>
                  <div className="pt-2 flex items-center gap-1.5 font-mono text-[8px] uppercase text-[#3079D8] font-black tracking-widest">
                    <span>EXPLORE PROJECT</span>
                    <ChevronRight size={10} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      )}

      <footer className="bg-neutral-950 py-16 text-center text-neutral-600 border-t border-neutral-900/60 font-mono text-[10px] tracking-widest uppercase">
        <p>© 2026 NEORAMA STUDIO. AI PRODUCTION — CONTENT, DESIGN &amp; DEVELOPMENT.</p>
      </footer>

      {/* PHOTO LIGHTBOX */}
      <AnimatePresence>
        {lightboxOpen && stills.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black flex flex-col select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <div className="flex items-center justify-between text-white p-5 z-10">
              <span className="font-mono text-[#3079D8] text-[9.5px] uppercase tracking-widest font-black">{p.brand} // AI STILLS</span>
              <button onClick={() => setLightboxOpen(false)} className="p-2 rounded-full bg-white/5 border border-white/10 hover:bg-white hover:text-neutral-950 transition-all cursor-pointer" aria-label="Close">
                <X size={15} />
              </button>
            </div>
            <div className="relative flex-1 flex items-center justify-center px-4 pb-6">
              <button onClick={prev} className="absolute left-2 md:left-6 p-3 rounded-full bg-white/5 hover:bg-white hover:text-black text-white transition-all border border-white/10 cursor-pointer hidden sm:flex" aria-label="Previous">
                <ChevronLeft size={20} />
              </button>
              <img src={stills[photoIndex]} alt={`${p.brand} — AI still`} className="max-h-[85vh] max-w-[90vw] w-auto h-auto rounded-xl shadow-2xl" />
              <button onClick={next} className="absolute right-2 md:right-6 p-3 rounded-full bg-white/5 hover:bg-white hover:text-black text-white transition-all border border-white/10 cursor-pointer hidden sm:flex" aria-label="Next">
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FILM MODAL */}
      <AnimatePresence>
        {film && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center select-none"
            onClick={() => setOpenFilm(null)}
          >
            <button onClick={(e) => { e.stopPropagation(); setOpenFilm(null); }} className="absolute top-5 right-5 z-20 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10 cursor-pointer" aria-label="Close">
              <X size={16} className="text-white" />
            </button>
            {p.films.length > 1 && (
              <>
                <button onClick={(e) => { e.stopPropagation(); stepFilm(-1); }} className="absolute left-4 md:left-8 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10 cursor-pointer" aria-label="Previous film">
                  <ChevronLeft size={20} className="text-white" />
                </button>
                <button onClick={(e) => { e.stopPropagation(); stepFilm(1); }} className="absolute right-4 md:right-8 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center border border-white/10 cursor-pointer" aria-label="Next film">
                  <ChevronRight size={20} className="text-white" />
                </button>
              </>
            )}
            <div
              className={`relative flex flex-col items-center gap-5 w-full px-16 md:px-0 ${film.vertical === false ? "max-w-5xl" : "max-w-sm"}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full rounded-2xl overflow-hidden bg-neutral-900 shadow-2xl" style={{ aspectRatio: film.vertical === false ? "16/9" : "9/16", maxHeight: "80vh" }}>
                <iframe
                  key={film.vimeoId}
                  src={`https://player.vimeo.com/video/${film.vimeoId}?autoplay=1&title=0&byline=0&portrait=0&color=3079D8`}
                  className="absolute inset-0 w-full h-full"
                  frameBorder="0"
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                  title={`${p.brand} — ${film.title}`}
                />
              </div>
              <div className="text-center space-y-1">
                <p className="font-mono text-[9px] uppercase tracking-[0.25em] font-bold text-[#3079D8]">{film.brand ?? p.brand} // AI Production</p>
                <h3 className="font-display text-base font-extrabold text-white uppercase tracking-wide">{film.title}</h3>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
