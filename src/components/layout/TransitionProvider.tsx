"use client";
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BrandStar from "@/components/ui/BrandStar";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TransitionContext = createContext<{
  triggerTransition: (href: string) => void;
} | null>(null);

export const useTransition = () => {
  const context = useContext(TransitionContext);
  if (!context) throw new Error("useTransition must be used within a TransitionProvider");
  return context;
};

export default function TransitionProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const topPanelRef = useRef<HTMLDivElement>(null);
  const bottomPanelRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);

  const [count, setCount] = useState(0);
  const [isInitialLoading, setIsInitialLoading] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const pendingOpenRef = useRef(false);
  const routeLoadedRef = useRef(false);
  const fallbackRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stateRef = useRef({ isTransitioning: false, isInitialLoading: false, pathname });

  useEffect(() => {
    stateRef.current = { isTransitioning, isInitialLoading, pathname };
  }, [isTransitioning, isInitialLoading, pathname]);

  const slideCurtainOpen = useCallback(() => {
    if (fallbackRef.current) {
      clearTimeout(fallbackRef.current);
      fallbackRef.current = null;
    }
    const tl = gsap.timeline();
    tl.to(topPanelRef.current, {
      yPercent: -100,
      duration: 0.38,
      ease: "power2.out",
      delay: 0.02,
    });
    tl.to(
      bottomPanelRef.current,
      {
        yPercent: 100,
        duration: 0.38,
        ease: "power2.out",
      },
      "<"
    );

    tl.call(() => {
      setIsTransitioning(false);
      ScrollTrigger.refresh();
    });
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasVisited = sessionStorage.getItem("hasVisited");
    let t: ReturnType<typeof setTimeout> | null = null;

    if (!hasVisited && !prefersReduced) {
      t = setTimeout(() => setIsInitialLoading(true), 0);
    } else {
      sessionStorage.setItem("hasVisited", "true");
      document.documentElement.classList.add("has-visited");
      if (topPanelRef.current && bottomPanelRef.current) {
        gsap.set(topPanelRef.current, { yPercent: -100 });
        gsap.set(bottomPanelRef.current, { yPercent: 100 });
      }
    }
    return () => {
      if (t) clearTimeout(t);
      if (fallbackRef.current) clearTimeout(fallbackRef.current);
    };
  }, []);

  const triggerTransition = useCallback(
    (href: string) => {
      const { isTransitioning: busy, isInitialLoading: loading, pathname: currentPath } = stateRef.current;
      if (busy || loading) return;

      const targetPath = href.split(/[?#]/)[0];
      if (targetPath === currentPath) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }

      setIsTransitioning(true);
      routeLoadedRef.current = false;
      pendingOpenRef.current = true;

      router.push(href);

      const tl = gsap.timeline();
      tl.to(topPanelRef.current, {
        yPercent: 0,
        duration: 0.28,
        ease: "power2.out",
      });
      tl.to(
        bottomPanelRef.current,
        {
          yPercent: 0,
          duration: 0.28,
          ease: "power2.out",
        },
        "<"
      );

      tl.call(() => {
        if (routeLoadedRef.current) {
          pendingOpenRef.current = false;
          slideCurtainOpen();
        } else {
          fallbackRef.current = setTimeout(() => {
            if (pendingOpenRef.current) {
              pendingOpenRef.current = false;
              slideCurtainOpen();
            }
          }, 1500);
        }
      });
    },
    [router, slideCurtainOpen]
  );

  // Trigger preloader animations only after elements are mounted and refs are bound
  useEffect(() => {
    if (!isInitialLoading || !brandRef.current || !numberRef.current) return;

    const spin = gsap.to(starRef.current, {
      rotation: 360,
      duration: 2.5,
      ease: "none",
      repeat: -1,
      transformOrigin: "center center",
    });

    gsap.fromTo(
      [brandRef.current, numberRef.current],
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
    );

    let progress = 0;

    const triggerExit = () => {
      const tl = gsap.timeline();
      tl.to([brandRef.current, numberRef.current], {
        opacity: 0,
        y: -16,
        duration: 0.22,
        ease: "power2.in",
      });

      tl.to(
        topPanelRef.current,
        {
          yPercent: -100,
          duration: 0.5,
          ease: "power3.inOut",
        },
        "-=0.05"
      );

      tl.to(
        bottomPanelRef.current,
        {
          yPercent: 100,
          duration: 0.5,
          ease: "power3.inOut",
        },
        "<"
      );

      tl.call(() => {
        spin.kill();
        sessionStorage.setItem("hasVisited", "true");
        setIsInitialLoading(false);
        document.documentElement.classList.add("has-visited");
        ScrollTrigger.refresh();
      });
    };

    const interval = setInterval(() => {
      const isReady = document.readyState === "complete" || document.readyState === "interactive";
      if (progress < 99) {
        progress += isReady ? Math.random() * 18 + 12 : Math.random() * 5 + 3;
        if (progress >= 99) progress = 99;
        setCount(Math.floor(progress));
      } else {
        clearInterval(interval);
        setCount(100);
        setTimeout(triggerExit, 60);
      }
    }, 16);

    return () => {
      clearInterval(interval);
      spin.kill();
    };
  }, [isInitialLoading]);

  // Slide open once Next.js has completed the route change
  useEffect(() => {
    routeLoadedRef.current = true;
    if (pendingOpenRef.current) {
      const isAnimating =
        gsap.isTweening(topPanelRef.current) || gsap.isTweening(bottomPanelRef.current);
      if (!isAnimating) {
        pendingOpenRef.current = false;
        slideCurtainOpen();
      }
    }
  }, [pathname, slideCurtainOpen]);

  // Intercept internal links for smooth curtain route transitions
  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      const targetAttr = anchor.getAttribute("target");
      const isDownload = anchor.hasAttribute("download");

      if (
        href &&
        href.startsWith("/") &&
        !href.includes("#") &&
        targetAttr !== "_blank" &&
        !isDownload
      ) {
        const targetPath = href.split("?")[0];
        if (targetPath === stateRef.current.pathname) {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        e.preventDefault();
        e.stopPropagation();
        triggerTransition(href);
      }
    };

    const handleLinkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      const targetAttr = anchor.getAttribute("target");
      const isDownload = anchor.hasAttribute("download");

      if (
        href &&
        href.startsWith("/") &&
        !href.includes("#") &&
        targetAttr !== "_blank" &&
        !isDownload
      ) {
        router.prefetch(href);
      }
    };

    document.addEventListener("click", handleLinkClick, { capture: true });
    document.addEventListener("mouseover", handleLinkHover, { capture: true, passive: true });
    return () => {
      document.removeEventListener("click", handleLinkClick, { capture: true });
      document.removeEventListener("mouseover", handleLinkHover, { capture: true });
    };
  }, [router, triggerTransition]);

  return (
    <TransitionContext.Provider value={{ triggerTransition }}>
      {children}

      {/* Global Preloader and Transition Curtain Overlay */}
      <div
        aria-hidden="true"
        className={`fixed inset-0 z-[999] ${
          isInitialLoading || isTransitioning ? "pointer-events-auto cursor-wait" : "pointer-events-none"
        }`}
      >
        <div
          ref={topPanelRef}
          className="absolute inset-x-0 top-0 h-1/2 bg-surface panel-top"
        />
        <div
          ref={bottomPanelRef}
          className="absolute inset-x-0 bottom-0 h-1/2 bg-surface panel-bottom"
        />

        {isInitialLoading && (
          <>
            <div
              ref={brandRef}
              className="absolute inset-0 flex flex-col items-center justify-center opacity-0 z-10"
            >
              <BrandStar ref={starRef} className="w-16 h-16 text-accent mb-6" />

              <p className="text-paper text-lg tracking-[0.4em] uppercase">
                <span className="font-light">DEV</span>
                <span className="font-bold">UX.</span>
              </p>
            </div>

            <div ref={numberRef} className="absolute bottom-8 left-8 z-10 pointer-events-none opacity-0">
              <span
                className="text-paper leading-none select-none flex items-baseline"
                style={{ fontWeight: 400, opacity: 0.12, letterSpacing: "-0.04em" }}
              >
                <span style={{ fontSize: "clamp(5rem, 12vw, 8rem)" }}>
                  {String(count).padStart(2, "0")}
                </span>
                <span style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", marginLeft: "0.5rem" }}>%</span>
              </span>
            </div>
          </>
        )}
      </div>
    </TransitionContext.Provider>
  );
}
