"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import gsap from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import ProjectVideo from "@/components/media/ProjectVideo";
import AnimatedLogoThumbnail from "@/components/media/AnimatedLogoThumbnail";
import ProjectMediaBadges from "@/components/media/ProjectMediaBadges";
import ArrowCircle from "@/components/ui/ArrowCircle";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { projects, categories, getYtId, ytThumb, type Project } from "@/data/projects";

function RowMedia({ project }: { project: Project }) {
  const ytId = getYtId(project.video);
  const thumb = ytId ? ytThumb(ytId) : project.image;

  return (
    <div className="relative w-full sm:w-64 lg:w-80 aspect-[16/10] rounded-2xl overflow-hidden border border-line bg-cream shrink-0">
      {project.slug === "logo-design-showcase" ? (
        <AnimatedLogoThumbnail />
      ) : project.video && ytId ? (
        <ProjectVideo thumbSrc={thumb} alt={project.title} />
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={thumb}
          alt={project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
        />
      )}
      <ProjectMediaBadges project={project} compact />
      <div className="absolute inset-0 z-10 pointer-events-none" />
    </div>
  );
}

/**
 * Filterable editorial list of every project. Filter state is synced
 * to `?category=` so browser Back navigation restores the selected view.
 */
export default function WorkExplorer() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawCategory = searchParams.get("category");
  const filter = rawCategory && categories.includes(rawCategory) ? rawCategory : "All";

  const setFilter = (cat: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `/work?${qs}` : "/work", { scroll: false });
  };

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const headerRef = useGsapReveal<HTMLDivElement>((el) => {
    gsap.fromTo(
      el.querySelectorAll(".wx-anim"),
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.09, duration: 0.85, ease: "power3.out", delay: 0.1 }
    );
  });

  return (
    <div className="max-w-[90rem] mx-auto px-5 md:px-10">
      {/* ── Page header ── */}
      <div ref={headerRef} className="pt-28 md:pt-40 pb-12 md:pb-16">
        <p className="wx-anim text-[11px] font-bold tracking-[0.22em] uppercase text-muted flex items-center gap-3 mb-6">
          <span className="w-7 h-px bg-accent" aria-hidden="true" />
          The archive
        </p>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <h1 className="wx-anim font-display text-[clamp(2.35rem,8vw,6.5rem)] leading-[0.98] tracking-tight text-ink">
            Every project<em className="italic text-accent">,</em>
            <br />
            one shelf<em className="text-accent">.</em>
          </h1>
          <p className="wx-anim text-muted text-sm max-w-xs leading-relaxed lg:pb-3 lg:text-right">
            {projects.length} projects across fintech, healthcare, SaaS & AI,
            consumer e-commerce, and brand identity — research to final interface.
          </p>
        </div>

        {/* Consolidated, URL-synced category filters */}
        <div
          className="wx-anim flex flex-wrap items-center gap-2 sm:gap-2.5 mt-10 md:mt-12"
          role="group"
          aria-label="Filter projects by category"
        >
          {categories.map((cat) => {
            const isActive = filter === cat;
            const count =
              cat === "All" ? projects.length : projects.filter((p) => p.category === cat).length;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                aria-pressed={isActive}
                className={`relative py-2 px-3.5 sm:py-2.5 sm:px-5 rounded-full text-[10px] sm:text-[11px] uppercase tracking-[0.12em] sm:tracking-[0.14em] font-semibold transition-all duration-300 cursor-pointer active:scale-95 border ${
                  isActive
                    ? "text-paper border-accent-text"
                    : "bg-card text-muted border-line shadow-card hover:border-ink/30 hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="wx-filter"
                    className="absolute inset-0 bg-accent-text rounded-full shadow-accent"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">
                  {cat} <span className="opacity-80 ml-1">{count}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Project rows ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="border-t border-line pb-20"
        >
          {filtered.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.slug}`}
              className="group flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-10 py-7 md:py-10 border-b border-line transition-colors duration-300 hover:bg-cream/60 sm:-mx-4 sm:px-4 rounded-2xl"
            >
              <RowMedia project={project} />

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent-text">
                    {project.category}
                  </span>
                </div>
                <h2 className="font-display text-2xl md:text-4xl text-ink leading-snug group-hover:text-accent-text transition-colors duration-300">
                  {project.title}
                </h2>
                <p className="text-sm text-muted leading-relaxed mt-2 line-clamp-2 max-w-2xl">
                  {project.description}
                </p>
              </div>

              <ArrowCircle size="md" className="hidden sm:flex" />
            </Link>
          ))}

          {filtered.length === 0 && (
            <p className="text-center py-32 text-muted text-sm uppercase tracking-widest">
              No projects in this category yet.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
