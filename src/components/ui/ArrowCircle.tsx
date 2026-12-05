import { LuArrowUpRight } from "react-icons/lu";

type ArrowCircleSize = "sm" | "md" | "lg";

const SIZE_STYLES: Record<ArrowCircleSize, { box: string; icon: number }> = {
  sm: { box: "w-11 h-11", icon: 18 },
  md: { box: "w-12 h-12 md:w-14 md:h-14", icon: 20 },
  lg: { box: "w-12 h-12 md:w-16 md:h-16", icon: 22 },
};

/**
 * Shared circular arrow affordance for interactive cards and navigation banners.
 * Uses a single consistent 45-degree hover rotation across the entire site.
 */
export default function ArrowCircle({
  size = "sm",
  className = "",
}: {
  size?: ArrowCircleSize;
  className?: string;
}) {
  const { box, icon } = SIZE_STYLES[size];
  return (
    <span
      aria-hidden="true"
      className={`${box} shrink-0 rounded-full border border-line bg-card flex items-center justify-center text-ink shadow-card group-hover:bg-accent-text group-hover:border-accent-text group-hover:text-paper group-hover:rotate-45 group-hover:shadow-accent transition-all duration-300 ${className}`}
    >
      <LuArrowUpRight size={icon} />
    </span>
  );
}
