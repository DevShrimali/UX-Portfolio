"use client";

import Link from "next/link";
import gsap from "gsap";
import { FiArrowUpRight } from "react-icons/fi";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { featuredProjects, getYtId, ytThumb } from "@/data/projects";

function previewSrc(project: (typeof featuredProjects)[number]) {
  const ytId = getYtId(project.video);
  return ytId ? ytThumb(ytId) : project.image;
}

/**
 * Editorial index of featured projects: numbered serif rows with a
 * cursor-following image preview on desktop, inline thumbs on mobile.
 */
export default function WorkIndex() {
  const cardsRef = useGsapReveal<HTMLDivElement>((container) => {
    gsap.fromTo(
      container.querySelectorAll(".work-card"),
      { y: 44, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.09,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: container, start: "top 82%", once: true },
      }
    );
  });

  return (
    <section
      id="work"
      className="relative bg-paper py-24 md:py-36"
    >
      <div className="max-w-[90rem] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14 md:mb-20">
          <SectionHeading
            eyebrow="Selected work"
            title="Case studies"
            accentWord="studies"
          />
          <ScrollReveal delay={0.1}>
            <p className="text-muted max-w-xs text-sm leading-relaxed md:text-right md:pb-2">
              Six projects that show how I think — strategy, structure,
              interface, and outcome.
            </p>
          </ScrollReveal>
        </div>

        {/* Asymmetric 2-column card grid */}
        <div ref={cardsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {featuredProjects.map((project) => (
            <Link
              key={project.id}
              href={`/work/${project.slug}`}
              className="work-card group block"
            >
              {/* Image Container with precise aspect ratio */}
              <div className="relative aspect-[16/10.5] w-full rounded-[1.8rem] overflow-hidden border border-line bg-cream shadow-[0_4px_24px_rgba(43,33,24,0.02)] group-hover:shadow-[0_24px_48px_rgba(43,33,24,0.05)] transition-all duration-500 ease-out">
                {/* project image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewSrc(project)}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />
                
                {/* Category & Year badges overlaid on top */}
                <div className="absolute top-5 left-5 right-5 flex items-center justify-between pointer-events-none">
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-accent bg-paper/95 backdrop-blur px-3.5 py-1.5 rounded-full border border-line/45 shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.95),inset_-1.5px_-1.5px_3.5px_rgba(43,33,24,0.05),0_4px_10px_rgba(43,33,24,0.02)]">
                    {project.category}
                  </span>
                  <span className="text-[10px] font-mono text-ink/70 bg-paper/95 backdrop-blur px-3 py-1.5 rounded-full border border-line/45 shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.95),inset_-1.5px_-1.5px_3.5px_rgba(43,33,24,0.05),0_4px_10px_rgba(43,33,24,0.02)]">
                    {project.year}
                  </span>
                </div>
                
                {/* Hover overlay graphic */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Text metadata below the card image */}
              <div className="mt-6 flex justify-between items-start gap-4 px-2">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-ink group-hover:text-accent transition-colors duration-300 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mt-2.5 max-w-md">
                    {project.subtitle}
                  </p>
                </div>
                
                {/* Action button icon */}
                <span className="w-11 h-11 rounded-full border border-line bg-white flex items-center justify-center text-ink shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.85),inset_-1.5px_-1.5px_4px_rgba(43,33,24,0.06),0_4px_12px_rgba(43,33,24,0.02)] group-hover:bg-accent group-hover:border-accent/0 group-hover:text-paper group-hover:rotate-45 group-hover:shadow-[inset_2px_2px_4px_rgba(255,255,255,0.45),inset_-2px_-2px_6px_rgba(0,0,0,0.25),0_8px_16px_rgba(232,89,12,0.22)] transition-all duration-300 shrink-0 mt-1">
                  <FiArrowUpRight size={18} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <ScrollReveal delay={0.15}>
          <div className="mt-16 flex justify-center">
            <Button href="/work" variant="dark" magnetic arrow>
              All projects
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
