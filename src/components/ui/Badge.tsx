type BadgeVariant = "accent" | "neutral" | "paper" | "dark";

const VARIANT_STYLES: Record<BadgeVariant, string> = {
  accent: "font-bold text-accent-text bg-accent-soft border border-accent-text/20",
  neutral: "font-medium text-muted bg-card border border-line",
  paper: "font-bold text-accent-text bg-paper/95 backdrop-blur-sm border border-line shadow-card",
  dark: "font-bold text-paper bg-surface/85 backdrop-blur-sm border border-white/15 shadow-pill",
};

/**
 * Shared uppercase pill badge used across project cards, capabilities,
 * timeline status, and case-study metadata tags.
 */
export default function Badge({
  children,
  variant = "neutral",
  className = "",
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.14em] whitespace-nowrap ${VARIANT_STYLES[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
