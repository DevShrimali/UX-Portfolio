"use client";
import gsap from "gsap";
import { LuGraduationCap } from "react-icons/lu";
import SectionHeading from "@/components/ui/SectionHeading";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { experience, education } from "@/data/profile";

/**
 * Career timeline along a central spine (alternating sides on desktop),
 * followed by a compact education & certification grid.
 */
export default function Journey() {
  const timelineRef = useGsapReveal<HTMLDivElement>((container) => {
    // Draw vertical spine dynamically on scroll - scrubbed to scroll
    gsap.fromTo(
      container.querySelector(".tl-spine"),
      { scaleY: 0 },
      {
        scaleY: 1,
        ease: "none",
        transformOrigin: "top center",
        scrollTrigger: {
          trigger: container.querySelector(".tl-spine"),
          start: "top 85%",
          end: "bottom 92%",
          scrub: true,
        }
      }
    );

    const mm = gsap.matchMedia();

    // Desktop animations (min-width: 768px): slide sides horizontally, scrubbed to scroll
    mm.add("(min-width: 768px)", () => {
      const entries = container.querySelectorAll(".tl-entry");
      entries.forEach((entry) => {
        const dot = entry.querySelector(".tl-dot");
        const date = entry.querySelector(".tl-date");
        const content = entry.querySelector(".tl-content");
        const isLeft = entry.classList.contains("tl-left");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: entry,
            start: "top 95%", // starts entering when card is near the bottom
            end: "top 62%",   // fully in place by upper-middle viewport
            scrub: 0.5,       // smooth scroll-tied transition
          }
        });

        tl.fromTo(dot, 
          { scale: 0.4, opacity: 0.2 }, 
          { scale: 1, opacity: 1, duration: 1 }
        );

        tl.fromTo(date,
          { x: isLeft ? -45 : 45, opacity: 0 },
          { x: 0, opacity: 1, duration: 1 },
          "<"
        );

        tl.fromTo(content,
          { x: isLeft ? 45 : -45, opacity: 0 },
          { x: 0, opacity: 1, duration: 1 },
          "<"
        );
      });
    });

    // Mobile animations (max-width: 767px): slide vertically, scrubbed to scroll
    mm.add("(max-width: 767px)", () => {
      const entries = container.querySelectorAll(".tl-entry");
      entries.forEach((entry) => {
        const dot = entry.querySelector(".tl-dot");
        const date = entry.querySelector(".tl-date");
        const content = entry.querySelector(".tl-content");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: entry,
            start: "top 98%",
            end: "top 72%",
            scrub: 0.5,
          }
        });

        tl.fromTo(dot, 
          { scale: 0.4, opacity: 0.2 }, 
          { scale: 1, opacity: 1, duration: 1 }
        );

        tl.fromTo(date,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "<"
        );

        tl.fromTo(content,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          "-=0.4"
        );
      });
    });

    return () => mm.revert();
  });

  const eduRef = useGsapReveal<HTMLDivElement>((container) => {
    gsap.fromTo(
      container.querySelectorAll(".edu-card"),
      { y: 40, opacity: 0, scale: 0.96 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: { 
          trigger: container, 
          start: "top 92%", 
          end: "top 68%",
          scrub: 0.6,
        },
      }
    );
  });

  return (
    <section id="journey" className="bg-paper py-24 md:py-36">
      <div className="max-w-[80rem] mx-auto px-5 md:px-10">
        <div className="text-center mb-16 md:mb-24">
          <SectionHeading
            eyebrow="Journey"
            title="Seven years, five teams"
            accentWord="Seven years,"
            align="center"
          />
        </div>

        {/* ── Career spine ── */}
        <div ref={timelineRef} className="relative">
          {/* Central line */}
          <div className="tl-spine absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-line md:-translate-x-1/2" />

          <div className="flex flex-col gap-12 md:gap-16">
            {experience.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <div
                  key={`${exp.company}-${exp.dates}`}
                  className={`tl-entry relative grid md:grid-cols-2 gap-4 md:gap-16 pl-12 md:pl-0 ${
                    left ? "tl-left" : "tl-right"
                  }`}
                >
                  {/* Node dot */}
                  <span
                    className={`tl-dot absolute left-5 md:left-1/2 top-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full border-[3px] border-paper z-10 ${
                      exp.current ? "bg-accent" : "bg-ink/30"
                    }`}
                  />
                  {exp.current && (
                    <span className="absolute left-5 md:left-1/2 top-2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-accent animate-ping opacity-50" />
                  )}

                  {/* Date side */}
                  <div
                    className={`tl-date md:flex md:items-start ${
                      left ? "md:justify-end md:pr-10 md:order-1" : "md:justify-start md:pl-10 md:order-2"
                    }`}
                  >
                    <p className="text-[12px] uppercase tracking-[0.18em] text-muted pt-1.5">
                      {exp.dates}
                      {exp.current && (
                        <span className="ml-3 text-[10px] font-bold text-accent bg-accent-soft border border-accent/20 px-2.5 py-1 rounded-full normal-case tracking-[0.1em]">
                          Now
                        </span>
                      )}
                    </p>
                  </div>

                  {/* Content side */}
                  <div
                    className={`tl-content ${
                      left ? "md:order-2 md:pl-10" : "md:order-1 md:pr-10 md:text-right"
                    }`}
                  >
                    <h3 className="font-display text-2xl md:text-3xl text-ink leading-snug">
                      {exp.role}
                    </h3>
                    <p className="text-accent text-sm font-semibold mt-1.5">{exp.company}</p>
                    <p className="text-muted text-xs mt-1">{exp.location}</p>
                    <p className="text-muted/90 text-[13px] leading-relaxed mt-3 max-w-md md:inline-block">
                      {exp.skills}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>



        {/* ── Education & certification ── */}
        <div ref={eduRef} className="mt-24 md:mt-32">
          <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-muted flex items-center gap-3 mb-10">
            <LuGraduationCap size={15} className="text-accent" />
            Education & certification
          </p>
 
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {education.map((edu) => (
              <div
                key={`${edu.course}-${edu.dates}`}
                className="edu-card group relative bg-white border border-line/50 rounded-2xl p-6 pr-12 shadow-[inset_2px_2px_4px_rgba(255,255,255,0.9),inset_-2px_-2px_6px_rgba(43,33,24,0.04),0_6px_14px_rgba(43,33,24,0.02)] transition-all duration-500 ease-out hover:-translate-y-1 hover:bg-[#2b2118] hover:border-transparent hover:shadow-[inset_2px_2px_4px_rgba(255,255,255,0.15),inset_-2px_-2px_6px_rgba(0,0,0,0.4),0_12px_24px_rgba(43,33,24,0.15)]"
              >
                <div className="absolute top-6 right-6">
                  {getEducationIcon(edu.course)}
                </div>

                <p className="text-[11px] text-muted tracking-wide mb-3 group-hover:text-paper/60 transition-colors duration-500">
                  {edu.dates}
                </p>
                <h4 className="font-semibold text-ink text-[15px] leading-snug mb-1.5 pr-2 group-hover:text-paper transition-colors duration-500">
                  {edu.course}
                </h4>
                <p className="text-sm text-accent transition-colors duration-500">
                  {edu.institution}
                </p>
                {edu.details && (
                  <p className="text-[12px] text-muted leading-relaxed mt-3 group-hover:text-paper/50 transition-colors duration-500">
                    {edu.details}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function getEducationIcon(course: string) {
  const c = course.toLowerCase();
  if (c.includes("bachelor") || c.includes("btech")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5.5 h-5.5 text-muted/30 group-hover:text-accent transition-colors duration-300 ease-out"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }
  if (c.includes("diploma")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5.5 h-5.5 text-muted/30 group-hover:text-accent transition-colors duration-300 ease-out"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    );
  }
  if (c.includes("assessment")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5.5 h-5.5 text-muted/30 group-hover:text-accent transition-colors duration-300 ease-out"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
        <polyline points="22 4 12 14.01 9 11.01" />
      </svg>
    );
  }
  if (c.includes("illustrator")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5.5 h-5.5 text-muted/30 group-hover:text-accent transition-colors duration-300 ease-out"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
      </svg>
    );
  }
  if (c.includes("adobe xd") || c.includes("process")) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="w-5.5 h-5.5 text-muted/30 group-hover:text-accent transition-colors duration-300 ease-out"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5.5 h-5.5 text-muted/30 group-hover:text-accent transition-colors duration-300 ease-out"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="3" width="20" height="18" rx="2" ry="2" />
      <line x1="2" y1="9" x2="22" y2="9" />
      <line x1="6" y1="6" x2="6" y2="6.01" />
      <line x1="10" y1="6" x2="10" y2="6.01" />
    </svg>
  );
}
