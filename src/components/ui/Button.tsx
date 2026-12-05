"use client";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import Magnetic from "./Magnetic";

type ButtonVariant = "solid" | "dark" | "outline" | "light" | "ghostDark";
type ButtonSize = "sm" | "md";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  magnetic?: boolean;
  arrow?: boolean;
  fullWidth?: boolean;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

const VARIANTS: Record<ButtonVariant, string> = {
  solid:
    "bg-accent-text text-paper shadow-accent hover:bg-ink hover:shadow-pill",
  dark:
    "bg-ink text-paper shadow-pill hover:bg-accent-text hover:shadow-accent",
  outline:
    "bg-card border border-line text-ink shadow-card hover:border-accent-text hover:text-accent-text",
  light:
    "bg-paper text-ink shadow-float hover:bg-accent-text hover:text-paper",
  ghostDark:
    "border border-paper/35 bg-surface/70 backdrop-blur-sm text-paper hover:border-accent-on-dark hover:text-accent-on-dark",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2.5 text-[10px] sm:text-[11px] tracking-[0.15em] gap-2",
  md: "px-6 py-3.5 sm:px-7 sm:py-4 text-[11px] sm:text-[12px] tracking-[0.16em] gap-2.5",
};

export default function Button({
  href,
  children,
  variant = "solid",
  size = "md",
  external = false,
  magnetic = false,
  arrow = false,
  fullWidth = false,
  leadingIcon,
  trailingIcon,
  className = "",
  onClick,
}: ButtonProps) {
  const layout = fullWidth
    ? "w-full flex items-center justify-between"
    : "inline-flex items-center justify-center";

  const combined = `group ${layout} rounded-full font-bold uppercase transition-all duration-300 active:scale-[0.97] ${SIZES[size]} ${VARIANTS[variant]} ${className}`;

  const defaultTrailing = arrow ? (
    external ? (
      <LuArrowUpRight
        size={size === "sm" ? 13 : 15}
        className="shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200"
        aria-hidden="true"
      />
    ) : (
      <LuArrowRight
        size={size === "sm" ? 14 : 16}
        className="shrink-0 group-hover:translate-x-1 transition-transform duration-200"
        aria-hidden="true"
      />
    )
  ) : null;

  const content = fullWidth ? (
    <>
      <span className="truncate">{children}</span>
      {trailingIcon ?? defaultTrailing}
    </>
  ) : (
    <>
      {leadingIcon}
      <span>{children}</span>
      {trailingIcon ?? defaultTrailing}
    </>
  );

  const link = external ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={combined}
      onClick={onClick}
    >
      {content}
    </a>
  ) : href.startsWith("#") ? (
    <a href={href} className={combined} onClick={onClick}>
      {content}
    </a>
  ) : (
    <Link href={href} className={combined} onClick={onClick}>
      {content}
    </Link>
  );

  return magnetic ? <Magnetic className={fullWidth ? "w-full" : undefined}>{link}</Magnetic> : link;
}
