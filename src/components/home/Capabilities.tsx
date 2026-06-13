import SectionHeading from "@/components/ui/SectionHeading";
import { capabilities } from "@/data/profile";

function renderSVG(num: string) {
  switch (num) {
    case "01":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-16 h-16 md:w-20 md:h-20 text-muted/30 group-hover/card:text-accent transition-colors duration-500 ease-out"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="45" cy="45" r="22" />
          <line x1="61" y1="61" x2="85" y2="85" strokeWidth="2" />
          <line x1="33" y1="38" x2="57" y2="38" />
          <line x1="33" y1="46" x2="52" y2="46" />
          <line x1="33" y1="54" x2="45" y2="54" />
          <path
            d="M 72 25 L 75 32 L 82 35 L 75 38 L 72 45 L 69 38 L 62 35 L 69 32 Z"
            fill="currentColor"
            stroke="none"
            className="opacity-0 group-hover/card:opacity-100 transition-opacity duration-500 ease-out"
          />
        </svg>
      );
    case "02":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-16 h-16 md:w-20 md:h-20 text-muted/30 group-hover/card:text-accent transition-colors duration-500 ease-out"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="40" y="15" width="20" height="16" rx="3" />
          <rect x="15" y="65" width="20" height="16" rx="3" />
          <rect x="65" y="65" width="20" height="16" rx="3" />
          <path d="M 50 31 L 50 48 L 25 48 L 25 65" />
          <path d="M 50 48 L 75 48 L 75 65" />
          <path d="M 21 61 L 25 65 L 29 61" />
          <path d="M 71 61 L 75 65 L 79 61" />
          <path d="M 35 73 L 65 73" strokeDasharray="3 3" />
        </svg>
      );
    case "03":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-16 h-16 md:w-20 md:h-20 text-muted/30 group-hover/card:text-accent transition-colors duration-500 ease-out"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="15" y="15" width="70" height="70" rx="6" />
          <line x1="15" y1="32" x2="85" y2="32" />
          <circle cx="25" cy="23" r="2.5" fill="currentColor" stroke="none" />
          <circle cx="33" cy="23" r="2.5" fill="currentColor" stroke="none" />
          <path d="M 30 65 C 45 40, 55 40, 70 65" />
          <rect x="27" y="62" width="6" height="6" fill="var(--color-paper)" />
          <rect x="67" y="62" width="6" height="6" fill="var(--color-paper)" />
          <rect x="47" y="49" width="6" height="6" fill="currentColor" />
          <line x1="50" y1="52" x2="35" y2="52" />
          <circle cx="35" cy="52" r="2" fill="currentColor" stroke="none" />
          <line x1="50" y1="52" x2="65" y2="52" />
          <circle cx="65" cy="52" r="2" fill="currentColor" stroke="none" />
        </svg>
      );
    case "04":
      return (
        <svg
          viewBox="0 0 100 100"
          className="w-16 h-16 md:w-20 md:h-20 text-muted/30 group-hover/card:text-accent transition-colors duration-500 ease-out"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="15" y="15" width="30" height="30" rx="4" />
          <rect x="55" y="15" width="30" height="30" rx="4" strokeDasharray="3 3" />
          <rect x="15" y="55" width="30" height="30" rx="4" />
          <rect x="55" y="55" width="30" height="30" rx="4" strokeWidth="2" />
          <circle cx="70" cy="70" r="3" fill="currentColor" stroke="none" />
          <path
            d="M 75 75 L 86 86 L 81 77 L 86 75 Z"
            fill="currentColor"
            className="translate-x-[-4px] translate-y-[-4px] group-hover/card:translate-x-0 group-hover/card:translate-y-0 transition-transform duration-300 ease-out"
          />
        </svg>
      );
    default:
      return null;
  }
}

/**
 * Sticky-stacking capability cards: each card pins below the previous one
 * while scrolling, building a layered deck. Pure CSS sticky — no JS.
 */
export default function Capabilities() {
  return (
    <section id="capabilities" className="bg-cream rounded-[2.5rem] mx-3 md:mx-6 py-24 md:py-32 mb-12 md:mb-16">
      <div className="max-w-[80rem] mx-auto px-5 md:px-10">
        <div className="max-w-2xl mb-16 md:mb-24">
          <SectionHeading
            eyebrow="Capabilities"
            title="What I bring to a product team"
            accentWord="bring"
          />
        </div>

        <div className="flex flex-col gap-6">
          {capabilities.map((cap, i) => (
            <div
              key={cap.num}
              className="sticky"
              style={{ top: `${6 + i * 1.25}rem` }}
            >
              <div className="group/card bg-card border border-line/65 rounded-[2rem] p-7 md:p-12 shadow-[inset_2.5px_2.5px_5px_rgba(255,255,255,0.95),inset_-2.5px_-2.5px_6px_rgba(43,33,24,0.04),0_6px_20px_rgba(43,33,24,0.015)] hover:shadow-[inset_3.5px_3.5px_6px_rgba(255,255,255,0.95),inset_-3.5px_-3.5px_8px_rgba(43,33,24,0.06),0_20px_40px_rgba(43,33,24,0.04)] hover:-translate-y-1 transition-all duration-500 ease-out">
                <div className="grid grid-cols-1 lg:grid-cols-[5rem_1fr_9rem_auto] gap-6 lg:gap-10 items-center">
                  {/* Number column */}
                  <span className="font-mono text-sm text-accent hidden lg:block">{cap.num}</span>

                  {/* Main content + mobile layout */}
                  <div className="flex flex-col sm:flex-row gap-6 items-start justify-between lg:contents">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-mono text-sm text-accent lg:hidden">{cap.num}</span>
                        <h3 className="font-display text-2xl md:text-4xl text-ink">
                          {cap.title}
                        </h3>
                      </div>
                      <p className="text-muted text-sm md:text-base leading-relaxed max-w-xl">
                        {cap.desc}
                      </p>
                    </div>

                    {/* SVG column */}
                    <div className="shrink-0 flex items-center justify-center">
                      <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-white border border-line/60 p-3 shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.95),inset_-1.5px_-1.5px_3.5px_rgba(43,33,24,0.04),0_4px_12px_rgba(43,33,24,0.015)] group-hover/card:shadow-[inset_2px_2px_4px_rgba(255,255,255,0.95),inset_-2px_-2px_5px_rgba(43,33,24,0.05),0_10px_20px_rgba(43,33,24,0.03)] group-hover/card:border-accent/15 transition-all duration-500 ease-out">
                        {renderSVG(cap.num)}
                      </div>
                    </div>
                  </div>

                  {/* Tags list */}
                  <ul className="flex lg:flex-col flex-wrap gap-2 lg:gap-2.5 lg:pt-1">
                    {cap.points.map((point) => (
                      <li
                        key={point}
                        className="text-[10px] md:text-[11px] font-medium uppercase tracking-[0.12em] text-muted bg-white/70 border border-line/50 rounded-full px-3.5 py-1.5 whitespace-nowrap shadow-[inset_1px_1px_2px_rgba(255,255,255,0.95),inset_-1px_-1px_2.5px_rgba(43,33,24,0.03)] transition-all duration-350 hover:bg-accent-soft hover:border-accent/20 hover:text-accent hover:shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.7),inset_-1.5px_-1.5px_3px_rgba(232,89,12,0.05),0_4px_10px_rgba(232,89,12,0.03)] group-hover/card:bg-white group-hover/card:border-line/70 group-hover/card:shadow-[inset_1.5px_1.5px_3px_rgba(255,255,255,0.95),inset_-1.5px_-1.5px_3px_rgba(43,33,24,0.05),0_4px_10px_rgba(43,33,24,0.02)] cursor-default"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
