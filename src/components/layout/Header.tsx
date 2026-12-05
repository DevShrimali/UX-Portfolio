"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";
import gsap from "gsap";
import { smoothScrollTo } from "@/components/layout/SmoothScroll";
import BrandStar from "@/components/ui/BrandStar";
import Button from "@/components/ui/Button";
import { identity } from "@/data/profile";

const NAV = [
  { label: "Work", href: "/work" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Journey", href: "/#journey" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "#contact" },
];

function Wordmark() {
  const starRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const star = starRef.current;
    if (!star) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.to(star, {
      rotation: 360,
      duration: 14,
      ease: "none",
      repeat: -1,
      transformOrigin: "center center",
    });
    return () => {
      tween.kill();
    };
  }, []);

  return (
    <Link href="/" className="flex items-center gap-2.5 group shrink-0" aria-label="Dev Shrimali — Home">
      <BrandStar
        ref={starRef}
        className="w-[18px] h-[18px] text-accent transition-transform duration-300 group-hover:scale-125"
      />
      <span className="font-display text-lg text-ink leading-none">
        Dev<em className="italic text-accent">.</em>
      </span>
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const { scrollY } = useScroll();
  const lastY = useRef(0);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  // Hide on scroll down, show on scroll up
  useMotionValueEvent(scrollY, "change", (y) => {
    setHidden(y > 120 && y > lastY.current);
    lastY.current = y;
  });

  // Body scroll lock, Escape, focus trap, and focus restoration for the mobile sheet
  useEffect(() => {
    if (!menuOpen) return;

    const triggerEl = menuBtnRef.current;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      triggerEl?.focus();
    };
  }, [menuOpen]);

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      smoothScrollTo(href);
    } else if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      smoothScrollTo(href.slice(1));
    }
    setMenuOpen(false);
  };

  const isActive = (href: string) => {
    if (href === "/work") return pathname === "/work" || pathname.startsWith("/work/");
    return false;
  };

  return (
    <>
      <a
        href="#main-content"
        onClick={(e) => {
          const main = document.getElementById("main-content");
          if (main) {
            e.preventDefault();
            main.focus({ preventScroll: true });
            smoothScrollTo(main);
          }
        }}
        className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-[100] focus-visible:px-5 focus-visible:py-3 focus-visible:rounded-full focus-visible:bg-ink focus-visible:text-paper focus-visible:text-xs focus-visible:font-bold focus-visible:uppercase focus-visible:tracking-[0.14em]"
      >
        Skip to main content
      </a>

      <motion.header
        animate={{ y: hidden && !menuOpen ? -100 : 0 }}
        transition={{ duration: 0.35, ease: [0.32, 0.72, 0, 1] }}
        onFocus={() => setHidden(false)}
        className="fixed top-4 md:top-6 inset-x-0 z-50 flex justify-center pointer-events-none"
      >
        <div className="w-[calc(100%-2rem)] md:w-auto max-w-[90rem] mx-auto px-5 md:px-6 h-13 md:h-14 flex items-center justify-between gap-6 lg:gap-8 bg-paper/95 backdrop-blur-md border border-line rounded-full shadow-pill pointer-events-auto">
          <Wordmark />

          {/* Desktop nav with spring-gliding hover pill */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden md:flex items-center gap-1"
          >
            {NAV.map((item) => {
              const active = isActive(item.href);
              const isHovered = hoveredNav === item.label;
              const cls = `relative text-[11px] uppercase tracking-[0.14em] font-bold px-3.5 py-2 rounded-full transition-colors duration-200 ${
                active
                  ? "text-accent-text bg-accent-soft/80"
                  : isHovered
                    ? "text-accent-text"
                    : "text-ink/85 hover:text-accent-text"
              }`;

              const labelContent = (
                <>
                  {isHovered && !active && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      className="absolute inset-0 rounded-full bg-accent/10"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              );

              return item.href.startsWith("#") ? (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.label)}
                  onFocus={() => setHoveredNav(item.label)}
                  onClick={(e) => onNavClick(e, item.href)}
                  className={cls}
                >
                  {labelContent}
                </a>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.label)}
                  onFocus={() => setHoveredNav(item.label)}
                  onClick={(e) => onNavClick(e, item.href)}
                  aria-current={active ? "page" : undefined}
                  className={cls}
                >
                  {labelContent}
                </Link>
              );
            })}
            <Button
              href={identity.resumeUrl}
              variant="dark"
              size="sm"
              external
              arrow
              className="ml-1 py-2"
            >
              Resume
            </Button>
          </nav>

          {/* Mobile trigger — 44x44px touch target */}
          <button
            ref={menuBtnRef}
            type="button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-sheet"
            onClick={() => setMenuOpen(true)}
            className="md:hidden flex items-center justify-center w-11 h-11 -mr-1.5 text-ink active:scale-90 transition-transform"
          >
            <LuMenu size={20} aria-hidden="true" />
          </button>
        </div>
      </motion.header>

      {/* Mobile sheet */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-sheet"
            ref={dialogRef}
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] bg-paper flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <div className="h-16 px-5 flex items-center justify-between border-b border-line">
              <Wordmark />
              <button
                type="button"
                aria-label="Close menu"
                autoFocus
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-center w-11 h-11 text-ink active:scale-90 transition-transform"
              >
                <LuX size={24} aria-hidden="true" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto flex flex-col justify-center px-6 sm:px-8 py-8 gap-1">
              {NAV.map((item, i) => {
                const active = isActive(item.href);
                const inner = (
                  <>
                    <span className="font-mono text-[11px] text-accent-text">0{i + 1}</span>
                    <span
                      className={`font-display text-3xl sm:text-4xl group-active:text-accent-text ${
                        active ? "text-accent-text" : "text-ink"
                      }`}
                    >
                      {item.label}
                    </span>
                  </>
                );
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.3 }}
                    className="border-b border-line"
                  >
                    {item.href.startsWith("#") ? (
                      <a
                        href={item.href}
                        onClick={(e) => onNavClick(e, item.href)}
                        className="flex items-baseline gap-4 py-4 group"
                      >
                        {inner}
                      </a>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={(e) => onNavClick(e, item.href)}
                        aria-current={active ? "page" : undefined}
                        className="flex items-baseline gap-4 py-4 group"
                      >
                        {inner}
                      </Link>
                    )}
                  </motion.div>
                );
              })}
              <motion.a
                href={identity.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.3 }}
                onClick={() => setMenuOpen(false)}
                className="mt-10 self-start inline-flex items-center gap-2 px-7 py-4 rounded-full bg-ink text-paper text-[12px] font-bold uppercase tracking-[0.18em] active:bg-accent-text transition-colors"
              >
                Resume <LuArrowUpRight size={14} aria-hidden="true" />
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
