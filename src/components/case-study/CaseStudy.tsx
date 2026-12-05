"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";
import { FaGooglePlay } from "react-icons/fa6";
import gsap from "gsap";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ArrowCircle from "@/components/ui/ArrowCircle";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import Lightbox from "./Lightbox";
import VideoCover from "./VideoCover";
import ProjectMediaBadges from "@/components/media/ProjectMediaBadges";
import { getRelated, getNext, logosMetadata, type Project } from "@/data/projects";

/* ─── Thin scroll-scrubbed reading progress bar ─── */
function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-accent origin-left z-[60] pointer-events-none"
    />
  );
}

/* ─── Shared top breadcrumb bar ─── */
function BreadcrumbBar({ label }: { label: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pb-6 md:pb-8 mb-6 md:mb-8 border-b border-line">
      <Link
        href="/work"
        className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-muted hover:text-accent-text transition-colors group"
      >
        <LuArrowLeft
          size={14}
          className="group-hover:-translate-x-1 transition-transform"
          aria-hidden="true"
        />
        All work
      </Link>
      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">{label}</span>
    </div>
  );
}

/* ─── Sticky meta sidebar ─── */
function MetaSidebar({ project }: { project: Project }) {
  const rows: { label: string; value: string }[] = [
    { label: "Role", value: project.role },
    { label: "Category", value: project.categoryLabel },
    { label: "Tools", value: project.tools.join(", ") },
  ];

  return (
    <aside aria-label="Project metadata" className="h-max">
      <div className="bg-card border border-line rounded-3xl p-7 divide-y divide-line shadow-card">
        {rows.map((row) => (
          <div key={row.label} className="py-4 first:pt-0 last:pb-0">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-2 font-bold">
              {row.label}
            </p>
            <p className="text-sm font-medium text-ink leading-snug">{row.value}</p>
          </div>
        ))}
      </div>

      {(project.websiteUrl || project.behanceUrl || project.appStoreUrl) && (
        <div className="mt-5 flex flex-col gap-3">
          {project.websiteUrl && (
            <Button href={project.websiteUrl} variant="dark" external fullWidth arrow>
              Live website
            </Button>
          )}
          {project.behanceUrl && (
            <Button
              href={project.behanceUrl}
              variant="solid"
              external
              fullWidth
              trailingIcon={
                <span
                  className="font-display font-black text-sm italic tracking-normal shrink-0"
                  aria-hidden="true"
                >
                  Bē
                </span>
              }
            >
              {project.behanceLabel || "Behance case study"}
            </Button>
          )}
          {project.appStoreUrl && (
            <Button
              href={project.appStoreUrl}
              variant="outline"
              external
              fullWidth
              trailingIcon={<FaGooglePlay size={12} className="shrink-0" aria-hidden="true" />}
            >
              Play Store App
            </Button>
          )}
        </div>
      )}
    </aside>
  );
}

/* ─── Numbered narrative block ─── */
function Chapter({
  n,
  kicker,
  title,
  children,
}: {
  n: string;
  kicker: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <ScrollReveal>
      <section className="grid md:grid-cols-[auto_1fr] gap-5 md:gap-10">
        <div className="flex md:flex-col items-center md:items-start gap-3">
          <span className="font-mono text-sm font-semibold text-accent-text">{n}</span>
          <span className="hidden md:block w-px flex-1 bg-line" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-3">
            {kicker}
          </p>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight text-ink mb-6">
            {title}
          </h2>
          {children}
        </div>
      </section>
    </ScrollReveal>
  );
}

function ResultStat({ text }: { text: string }) {
  const [head, ...rest] = text.split(" ");
  const isNumericStat = /^\d/.test(head);
  return (
    <div className="bg-card border border-line rounded-2xl p-5 shadow-card transition-all duration-300 hover:border-accent-text/40 hover:-translate-y-1">
      {isNumericStat && rest.length ? (
        <>
          <p className="font-display text-3xl text-accent-text leading-none mb-1.5">{head}</p>
          <p className="text-[11px] uppercase tracking-[0.1em] text-muted">{rest.join(" ")}</p>
        </>
      ) : (
        <p className="text-sm text-ink font-medium leading-snug">{text}</p>
      )}
    </div>
  );
}

/* ─── Shared related-work grid ─── */
function RelatedWork({ projects, wide = false }: { projects: Project[]; wide?: boolean }) {
  if (!projects.length) return null;
  return (
    <section
      className={`${wide ? "max-w-[85rem]" : "max-w-[80rem]"} mx-auto px-5 md:px-10 pb-24 md:pb-32`}
    >
      <div className="flex items-end justify-between gap-4 mb-12 border-t border-line pt-16">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-2">
            More work
          </p>
          <h2 className="font-display text-3xl md:text-4xl tracking-tight text-ink">
            Keep exploring
          </h2>
        </div>
        <Link
          href="/work"
          className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-muted hover:text-accent-text transition-colors shrink-0"
        >
          View all <LuArrowUpRight size={13} aria-hidden="true" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((rel) => (
          <Link key={rel.id} href={`/work/${rel.slug}`} className="group block">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-4 bg-cream border border-line shadow-card">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={rel.image}
                alt={rel.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)]"
              />
              <ProjectMediaBadges project={rel} compact />
            </div>
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-text mb-1">
              {rel.category}
            </p>
            <h3 className="font-display text-lg text-ink group-hover:text-accent-text transition-colors leading-snug">
              {rel.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

/* ─── Next case study banner ─── */
function NextProject({ next }: { next: Project }) {
  return (
    <Link
      href={`/work/${next.slug}`}
      className="group block bg-cream border-y border-line hover:bg-accent-soft/60 transition-colors duration-300"
    >
      <div className="max-w-[80rem] mx-auto px-5 md:px-10 py-14 md:py-24 flex items-center justify-between gap-4 md:gap-8">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-accent-text mb-2.5 md:mb-3">
            Next case study
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl tracking-tight leading-[1.08] text-ink group-hover:text-accent-text transition-colors line-clamp-2">
            {next.title}
          </h2>
          <p className="text-sm text-muted mt-2 line-clamp-1">{next.subtitle}</p>
        </div>
        <ArrowCircle size="lg" />
      </div>
    </Link>
  );
}

/* ═══════════════════════ MAIN ═══════════════════════ */
export default function CaseStudy({ project }: { project: Project }) {
  const [lightbox, setLightbox] = useState<number | null>(null);
  const related = getRelated(project, 3);
  const next = getNext(project);
  const isLogoShowcase = project.slug === "logo-design-showcase";

  const researchInsights = project.research
    .split(/(?<=[.!?]["']?)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const galleryRef = useGsapReveal<HTMLDivElement>((container) => {
    gsap.fromTo(
      container.querySelectorAll(".gal-item"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: container, start: "top 85%", once: true },
      }
    );
  });

  if (isLogoShowcase) {
    const logoCaptions = logosMetadata.map((m) => ({
      title: m.name,
      subtitle: m.category,
      description: m.concept,
    }));

    return (
      <main id="main-content" tabIndex={-1} className="bg-paper text-ink outline-none">
        <ReadingProgress />
        <header className="max-w-[85rem] mx-auto px-5 md:px-10 pt-28 md:pt-36 pb-12">
          <BreadcrumbBar label="Brand Archive" />

          <ScrollReveal>
            <div className="flex flex-wrap gap-2 mb-6">
              <Badge variant="accent">{project.categoryLabel}</Badge>
              {project.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
            <h1 className="font-display text-[clamp(2.2rem,7.5vw,5.8rem)] leading-[0.98] tracking-tight text-ink max-w-5xl mb-5 md:mb-6">
              {project.title}
            </h1>
            <p className="font-display italic text-xl md:text-3xl text-muted mb-8">
              {project.subtitle}
            </p>
            <p className="text-base md:text-lg text-muted leading-[1.75] max-w-4xl mb-12">
              A curated archive of custom marks and logotypes designed for agencies, startups, and
              brand transformations. Each emblem is built on geometric grids, balanced typography,
              and clean vector scalability.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y border-line">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-2 font-bold">
                  Role
                </p>
                <p className="text-sm font-medium text-ink">{project.role}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-2 font-bold">
                  Core Tools
                </p>
                <p className="text-sm font-medium text-ink">{project.tools.join(", ")}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-muted mb-2 font-bold">
                  Scope
                </p>
                <p className="text-sm font-medium text-ink">
                  {logosMetadata.length} Unique Brand Marks
                </p>
              </div>
            </div>
          </ScrollReveal>
        </header>

        {/* ── Brand Philosophy Section ── */}
        <section className="max-w-[85rem] mx-auto px-5 md:px-10 pb-20">
          <h2 className="sr-only">Brand philosophy</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-2xl border border-line p-6 shadow-card">
              <span className="text-accent-text text-[11px] font-bold uppercase tracking-[0.16em]">
                01 / Concept First
              </span>
              <h3 className="font-display text-lg text-ink mt-3 mb-2">Dual Meaning Geometry</h3>
              <p className="text-xs text-muted leading-relaxed">
                Every mark combines two core brand concepts (e.g. monogram + utility symbol) into a
                single, cohesive, high-recall vector shape.
              </p>
            </div>
            <div className="bg-card rounded-2xl border border-line p-6 shadow-card">
              <span className="text-accent-text text-[11px] font-bold uppercase tracking-[0.16em]">
                02 / Grid Precision
              </span>
              <h3 className="font-display text-lg text-ink mt-3 mb-2">Scale Resilient Paths</h3>
              <p className="text-xs text-muted leading-relaxed">
                Engineered using precise geometric layouts, golden ratio alignments, and optical
                correction to scale from 16px favicons to billboards.
              </p>
            </div>
            <div className="bg-card rounded-2xl border border-line p-6 shadow-card">
              <span className="text-accent-text text-[11px] font-bold uppercase tracking-[0.16em]">
                03 / Custom Types
              </span>
              <h3 className="font-display text-lg text-ink mt-3 mb-2">Tailored Typography</h3>
              <p className="text-xs text-muted leading-relaxed">
                Logotypes are matched with bespoke letter adjustments, custom ligatures, and optical
                kerning to establish proprietary visual ownership.
              </p>
            </div>
          </div>
        </section>

        {/* ── Brand Logos Gallery Showcase ── */}
        <section className="max-w-[85rem] mx-auto px-5 md:px-10 pb-28 md:pb-36">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10 border-b border-line pb-5">
            <h2 className="font-display text-2xl md:text-3xl text-ink">The Design Archive</h2>
            <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
              {project.gallery.length} Custom Marks · Select to expand
            </span>
          </div>

          <div
            ref={galleryRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
          >
            {project.gallery.map((img, i) => {
              const meta = logosMetadata[i];
              if (!meta) return null;
              return (
                <button
                  key={img}
                  type="button"
                  onClick={() => setLightbox(i)}
                  aria-label={`Expand ${meta.name} logo (${meta.category})`}
                  className="gal-item group text-left rounded-3xl border border-line bg-card overflow-hidden shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent-text/40 hover:shadow-card-hover cursor-zoom-in flex flex-col"
                >
                  <div className="relative w-full aspect-[3/2] overflow-hidden bg-cream">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={`${meta.name} — ${meta.category}`}
                      loading="lazy"
                      decoding="async"
                      className={`w-full h-full transition-transform duration-500 group-hover:scale-105 ${
                        img.includes("/kp.") ? "object-contain p-3 bg-surface" : "object-cover"
                      }`}
                    />
                    <Badge
                      variant="dark"
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    >
                      Expand
                    </Badge>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-lg text-ink group-hover:text-accent-text transition-colors leading-tight">
                        {meta.name}
                      </span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent-text shrink-0">
                        {meta.category}
                      </span>
                    </div>
                    <p className="text-xs text-muted leading-relaxed mt-2">{meta.concept}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <AnimatePresence>
          {lightbox !== null && (
            <Lightbox
              images={project.gallery}
              captions={logoCaptions}
              startIndex={lightbox}
              onClose={() => setLightbox(null)}
            />
          )}
        </AnimatePresence>

        <RelatedWork projects={related} wide />
        <NextProject next={next} />
      </main>
    );
  }

  return (
    <main id="main-content" tabIndex={-1} className="bg-paper text-ink outline-none">
      <ReadingProgress />
      <header className="max-w-[80rem] mx-auto px-5 md:px-10 pt-28 md:pt-36 pb-8">
        <BreadcrumbBar label={`Case study · ${String(project.id).padStart(2, "0")}`} />

        <ScrollReveal>
          <div className="flex flex-wrap gap-2 mb-6">
            <Badge variant="accent">{project.categoryLabel}</Badge>
            {project.tags
              .filter((t) => t.toLowerCase() !== project.category.toLowerCase())
              .map((tag) => (
                <Badge key={tag} variant="neutral">
                  {tag}
                </Badge>
              ))}
          </div>
          <h1 className="font-display text-[clamp(2.15rem,7vw,5.2rem)] leading-[1.04] tracking-tight text-ink max-w-5xl mb-4">
            {project.title}
          </h1>
          <p className="font-display italic text-xl md:text-3xl text-muted">{project.subtitle}</p>
        </ScrollReveal>
      </header>

      {/* ── Intro Columns: Visual + Summary first on mobile & desktop, MetaSidebar beside on desktop ── */}
      <div className="max-w-[80rem] mx-auto px-5 md:px-10 mb-20 md:mb-28">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_20rem] gap-10 lg:gap-16 items-start">
          <div className="flex flex-col gap-6 md:gap-8">
            <ScrollReveal>
              <p className="text-base md:text-lg text-muted leading-[1.75] max-w-3xl">
                {project.description}
              </p>
            </ScrollReveal>

            <ScrollReveal>
              <div className="w-full">
                {project.video ? (
                  <VideoCover videoUrl={project.video} title={project.title} />
                ) : (
                  <div className="w-full rounded-3xl overflow-hidden border border-line bg-cream shadow-card">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                )}
              </div>
            </ScrollReveal>
          </div>

          <div className="lg:sticky lg:top-24">
            <MetaSidebar project={project} />
          </div>
        </div>
      </div>

      {/* ── Gallery ── */}
      {project.gallery.length > 0 && (
        <section className="max-w-[80rem] mx-auto px-5 md:px-10 pb-20 md:pb-28">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8 border-b border-line pb-5">
            <h2 className="font-display text-2xl md:text-3xl text-ink">Final screens</h2>
            <span className="text-[11px] uppercase tracking-[0.14em] text-muted">
              {project.gallery.length} {project.gallery.length === 1 ? "screen" : "screens"} ·
              select to expand
            </span>
          </div>

          <div
            ref={galleryRef}
            className="grid gap-3 md:gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
          >
            {project.gallery.map((img, i) => (
              <button
                key={img}
                type="button"
                onClick={() => setLightbox(i)}
                aria-label={`Open ${project.title} screen ${i + 1}`}
                className="gal-item group relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-cream shadow-card cursor-zoom-in"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={img}
                  alt={`${project.title} — screen ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-300 flex items-center justify-center"
                >
                  <Badge
                    variant="dark"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    View
                  </Badge>
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ── Body: Centered narrative chapters ── */}
      <div className="max-w-4xl mx-auto px-5 md:px-10 pb-24 md:pb-32 flex flex-col gap-20 md:gap-28">
        <Chapter n="01" kicker="Problem & context" title="The challenge">
          <p className="text-base md:text-lg text-muted leading-[1.85]">{project.challenge}</p>
        </Chapter>

        <Chapter n="02" kicker="Role & responsibilities" title="What I owned">
          <p className="text-base md:text-lg text-muted leading-[1.85] mb-7">
            {project.responsibilities}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.skills.map((s) => (
              <Badge key={s} variant="neutral">
                {s}
              </Badge>
            ))}
          </div>
        </Chapter>

        <Chapter n="03" kicker="Research & insights" title="What I found">
          <div className="border-t border-line">
            {researchInsights.map((insight, i) => (
              <div key={i} className="flex gap-4 py-5 border-b border-line">
                <span className="font-mono text-[11px] font-semibold text-accent-text shrink-0 mt-1">
                  0{i + 1}
                </span>
                <p className="text-sm md:text-base text-ink/90 leading-relaxed">{insight}</p>
              </div>
            ))}
          </div>
        </Chapter>

        <Chapter n="04" kicker="Outcome & impact" title="The solution">
          <p className="text-base md:text-lg text-muted leading-[1.85] mb-10">{project.solution}</p>
          {project.results.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.results.map((r, i) => (
                <ResultStat key={i} text={r} />
              ))}
            </div>
          )}
        </Chapter>
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <Lightbox
            images={project.gallery}
            startIndex={lightbox}
            onClose={() => setLightbox(null)}
          />
        )}
      </AnimatePresence>

      <RelatedWork projects={related} />
      <NextProject next={next} />
    </main>
  );
}
