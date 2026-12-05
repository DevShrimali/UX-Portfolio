"use client";

import Link from "next/link";
import gsap from "gsap";
import SectionHeading from "@/components/ui/SectionHeading";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import ArrowCircle from "@/components/ui/ArrowCircle";
import ProjectMediaBadges from "@/components/media/ProjectMediaBadges";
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
              <div className="relative aspect-[16/10.5] w-full rounded-3xl overflow-hidden border border-line bg-cream shadow-card group-hover:shadow-card-hover transition-all duration-500 ease-out">
                {/* project image */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewSrc(project)}
                  alt={project.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover scale-[1.01] group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                />

                {/* Category badge overlaid on top */}
                <div className="absolute top-4 left-4 pointer-events-none">
                  <Badge variant="paper">{project.category}</Badge>
                </div>

                {/* Content type indicators (full case study, images, video) */}
                <ProjectMediaBadges project={project} />

                {/* Hover overlay graphic */}
                <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>

              {/* Text metadata below the card image */}
              <div className="mt-6 flex justify-between items-start gap-4 px-2">
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-ink group-hover:text-accent-text transition-colors duration-300 leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mt-2.5 max-w-md">
                    {project.subtitle}
                  </p>
                </div>

                <ArrowCircle size="sm" className="mt-1" />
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
