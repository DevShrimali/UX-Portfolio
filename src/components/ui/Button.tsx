"use client";
import Link from "next/link";
import Magnetic from "./Magnetic";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline" | "dark";
  external?: boolean;
  magnetic?: boolean;
  arrow?: boolean;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
};

const VARIANTS: Record<NonNullable<ButtonProps["variant"]>, string> = {
  solid: "bg-accent text-paper shadow-[inset_2.5px_2.5px_4px_rgba(255,255,255,0.45),inset_-2.5px_-2.5px_6px_rgba(0,0,0,0.25),0_8px_20px_rgba(232,89,12,0.18)] hover:bg-ink hover:shadow-[inset_2px_2px_4px_rgba(255,255,255,0.25),inset_-2px_-2px_6px_rgba(0,0,0,0.45),0_8px_20px_rgba(43,33,24,0.15)]",
  dark: "bg-ink text-paper shadow-[inset_2px_2px_4px_rgba(255,255,255,0.25),inset_-2px_-2px_6px_rgba(0,0,0,0.45),0_8px_20px_rgba(43,33,24,0.15)] hover:bg-accent hover:shadow-[inset_2.5px_2.5px_4px_rgba(255,255,255,0.45),inset_-2.5px_-2.5px_6px_rgba(0,0,0,0.25),0_8px_20px_rgba(232,89,12,0.18)]",
  outline: "bg-white border border-line text-ink shadow-[inset_2.5px_2.5px_4px_rgba(255,255,255,0.9),inset_-2.5px_-2.5px_6px_rgba(43,33,24,0.06),0_6px_14px_rgba(43,33,24,0.03)] hover:border-accent hover:text-accent hover:shadow-[inset_2.5px_2.5px_4px_rgba(255,255,255,0.85),inset_-2.5px_-2.5px_6px_rgba(232,89,12,0.08),0_8px_18px_rgba(232,89,12,0.08)]",
};

export default function Button({
  href,
  children,
  variant = "solid",
  external = false,
  magnetic = false,
  arrow = false,
  onClick,
}: ButtonProps) {
  const className = `group inline-flex items-center gap-3 px-7 py-4 rounded-full text-[12px] font-bold uppercase tracking-[0.18em] transition-colors duration-300 active:scale-95 ${VARIANTS[variant]}`;

  const content = (
    <>
      {children}
      {arrow && (
        <svg
          viewBox="0 0 24 24"
          className="w-4 h-4 fill-none stroke-current stroke-2 group-hover:translate-x-1 transition-transform duration-200"
        >
          <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );

  const link = external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {content}
    </a>
  ) : href.startsWith("#") ? (
    <a href={href} className={className} onClick={onClick}>
      {content}
    </a>
  ) : (
    <Link href={href} className={className} onClick={onClick}>
      {content}
    </Link>
  );

  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
