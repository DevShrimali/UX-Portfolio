import SectionHeading from "@/components/ui/SectionHeading";
import Badge from "@/components/ui/Badge";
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
            className="opacity-0 scale-75 origin-[72px_35px] group-hover/card:opacity-100 group-hover/card:scale-100 transition-all duration-500 ease-out"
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
          <rect
            x="40"
            y="15"
            width="20"
            height="16"
            rx="3"
            className="group-hover/card:-translate-y-0.5 transition-transform duration-300 ease-out"
          />
          <rect
            x="15"
            y="65"
            width="20"
            height="16"
            rx="3"
            className="group-hover/card:-translate-x-0.5 group-hover/card:translate-y-0.5 transition-transform duration-300 ease-out"
          />
          <rect
            x="65"
            y="65"
            width="20"
            height="16"
            rx="3"
            className="group-hover/card:translate-x-0.5 group-hover/card:translate-y-0.5 transition-transform duration-300 ease-out"
          />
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
          <g className="origin-[50px_52px] group-hover/card:-rotate-12 transition-transform duration-500 ease-out">
            <rect x="47" y="49" width="6" height="6" fill="currentColor" />
            <line x1="50" y1="52" x2="35" y2="52" />
            <circle cx="35" cy="52" r="2" fill="currentColor" stroke="none" />
            <line x1="50" y1="52" x2="65" y2="52" />
            <circle cx="65" cy="52" r="2" fill="currentColor" stroke="none" />
          </g>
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
    <section id="capabilities" className="bg-cream rounded-3xl md:rounded-[2.5rem] mx-2 sm:mx-3 md:mx-6 py-20 md:py-32 mb-12 md:mb-16">
      <div className="max-w-[80rem] mx-auto px-4 sm:px-5 md:px-10">
        <div className="max-w-2xl mb-12 md:mb-24">
          <SectionHeading
            eyebrow="Capabilities"
            title="What I bring to a product team"
            accentWord="bring"
          />
        </div>

        <div className="flex flex-col gap-5 md:gap-6">
          {capabilities.map((cap, i) => (
            <div
              key={cap.num}
              className="md:sticky"
              style={{ top: `${6 + i * 1.25}rem` }}
            >
              <div className="group/card bg-card border border-line rounded-3xl p-5 sm:p-7 md:p-12 shadow-card hover:shadow-card-hover hover:-translate-y-1 transition-all duration-500 ease-out">
                <div className="grid grid-cols-1 lg:grid-cols-[5rem_1fr_9rem_auto] gap-6 lg:gap-10 items-center">
                  {/* Number column */}
                  <span className="font-mono text-sm font-semibold text-accent-text hidden lg:block">{cap.num}</span>

                  {/* Main content + mobile layout */}
                  <div className="flex flex-col sm:flex-row gap-6 items-start justify-between lg:contents">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="font-mono text-sm font-semibold text-accent-text lg:hidden">{cap.num}</span>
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
                      <div className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-full bg-paper border border-line p-3 shadow-card group-hover/card:border-accent-text/25 transition-all duration-500 ease-out">
                        {renderSVG(cap.num)}
                      </div>
                    </div>
                  </div>

                  {/* Tags list */}
                  <ul className="flex lg:flex-col flex-wrap gap-2 lg:gap-2.5 lg:pt-1">
                    {cap.points.map((point) => (
                      <li key={point}>
                        <Badge
                          variant="neutral"
                          className="transition-colors duration-300 hover:bg-accent-soft hover:border-accent-text/25 hover:text-accent-text cursor-default"
                        >
                          {point}
                        </Badge>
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
