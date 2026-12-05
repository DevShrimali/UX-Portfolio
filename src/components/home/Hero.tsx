"use client";
import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { LuArrowDown, LuArrowUpRight } from "react-icons/lu";
import { smoothScrollTo } from "@/components/layout/SmoothScroll";
import BrandStar from "@/components/ui/BrandStar";
import Button from "@/components/ui/Button";
import { identity } from "@/data/profile";

const NOISE_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/%3E%3C/svg%3E";

export default function Hero() {
  const wowRef = useRef<HTMLSpanElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const filterTurbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const filterDisplacementRef = useRef<SVGFEDisplacementMapElement>(null);

  const wowText = "Empathy";

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced || !wowRef.current) return;

    const chars = wowRef.current.querySelectorAll(".wow-char");
    const tl = gsap.timeline();

    tl.fromTo(
      chars,
      { opacity: 0, x: -15, scale: 0.9 },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        stagger: 0.08,
        duration: 0.3,
        delay: 0.4,
        ease: "power2.out",
      }
    );

    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) return;

    const els = [
      ...(bottomLeftRef.current ? Array.from(bottomLeftRef.current.children) : []),
      ...(bottomRightRef.current ? Array.from(bottomRightRef.current.children) : []),
    ];

    if (els.length) {
      const tween = gsap.fromTo(
        els,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          delay: 0.85,
          duration: 0.9,
          ease: "power3.out",
        }
      );
      return () => {
        tween.kill();
      };
    }
  }, []);

  // Idle star rotation (respects reduced motion)
  useEffect(() => {
    const star = starRef.current;
    if (!star) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.to(star, {
      rotation: 360,
      duration: 8,
      ease: "none",
      repeat: -1,
      transformOrigin: "center center",
    });
    return () => {
      tween.kill();
    };
  }, []);

  // Interactive liquid glass effect — only runs rAF while pointer is active/settling
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (prefersReduced || isCoarsePointer) return;

    const hero = heroRef.current;
    const turb = filterTurbulenceRef.current;
    const disp = filterDisplacementRef.current;
    if (!hero || !turb || !disp) return;

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const currentScale = { val: 0 };
    let animFrameId: number | null = null;
    let isHovering = false;
    let frameCount = 0;

    const updateFilter = () => {
      frameCount += 0.02;
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      disp.setAttribute("scale", currentScale.val.toString());

      const baseFreqX = 0.015 + mouse.x * 0.005 + Math.sin(frameCount * 0.2) * 0.002;
      const baseFreqY = 0.02 + mouse.y * 0.008 + Math.cos(frameCount * 0.25) * 0.003;
      turb.setAttribute("baseFrequency", `${baseFreqX} ${baseFreqY}`);

      if (isHovering || currentScale.val > 0.1) {
        animFrameId = requestAnimationFrame(updateFilter);
      } else {
        disp.setAttribute("scale", "0");
        animFrameId = null;
      }
    };

    const startLoop = () => {
      if (animFrameId === null) {
        animFrameId = requestAnimationFrame(updateFilter);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      hero.style.setProperty("--mouse-x", `${x}px`);
      hero.style.setProperty("--mouse-y", `${y}px`);

      mouse.targetX = (x / rect.width) * 2 - 1;
      mouse.targetY = (y / rect.height) * 2 - 1;
    };

    const handleMouseEnter = () => {
      isHovering = true;
      hero.style.setProperty("--overlay-opacity", "0.6");
      gsap.killTweensOf(currentScale);
      gsap.to(currentScale, {
        val: 60,
        duration: 1.4,
        ease: "power2.out",
      });
      startLoop();
    };

    const handleMouseLeave = () => {
      isHovering = false;
      hero.style.setProperty("--overlay-opacity", "0");
      gsap.killTweensOf(currentScale);
      gsap.to(currentScale, {
        val: 0,
        duration: 1.4,
        ease: "power2.inOut",
      });
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    hero.addEventListener("mousemove", handleMouseMove);
    hero.addEventListener("mouseenter", handleMouseEnter);
    hero.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      hero.removeEventListener("mouseenter", handleMouseEnter);
      hero.removeEventListener("mouseleave", handleMouseLeave);
      gsap.killTweensOf(currentScale);
      if (animFrameId !== null) cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <section
      id="welcome"
      ref={heroRef}
      className="relative w-full min-h-[100svh] h-[100svh] overflow-hidden bg-surface"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        <Image
          src="/bg.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
          aria-hidden="true"
        />
        {/* Overlay: Distorted background limited to mouse pointer area via CSS radial mask */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none scale-[1.08] transition-opacity duration-500 ease-out"
          style={{
            filter: "url(#liquid-water-filter)",
            maskImage:
              "radial-gradient(circle 180px at var(--mouse-x, -9999px) var(--mouse-y, -9999px), black 0%, rgba(0,0,0,0.6) 50%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(circle 180px at var(--mouse-x, -9999px) var(--mouse-y, -9999px), black 0%, rgba(0,0,0,0.6) 50%, transparent 100%)",
            opacity: "var(--overlay-opacity, 0)",
          }}
        >
          <Image src="/bg.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </div>
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[2] bg-black/40" aria-hidden="true" />

      {/* Bottom gradient — stronger on mobile so CTAs & role stay crisp over portrait */}
      <div
        className="absolute inset-0 z-[3] bg-gradient-to-t from-surface via-surface/70 sm:via-surface/25 to-transparent"
        aria-hidden="true"
      />

      {/* CSP-safe inline SVG noise texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-[5] opacity-[0.14] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("${NOISE_DATA_URI}")`,
          backgroundRepeat: "repeat",
        }}
      />

      {/* Last updated badge — top right, positioned clear of the floating header across breakpoints */}
      <div className="absolute top-20 right-4 sm:right-6 lg:top-6 lg:right-8 lg:h-14 z-20 flex items-center pointer-events-none">
        <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-paper/75">
          Updated {identity.lastUpdated}
        </p>
      </div>

      {/* Person image — anchored cleanly to bottom edge */}
      <div className="absolute inset-0 z-[10] flex items-end justify-center pointer-events-none overflow-hidden pb-0">
        <Image
          src="/person.png"
          alt="Dev Shrimali, Senior Product Designer"
          width={1600}
          height={898}
          priority
          className="h-[66vh] sm:h-[76vh] md:h-[86vh] lg:h-[95vh] w-auto max-w-none object-contain object-bottom"
        />
      </div>

      {/* Hero heading — semantic h1 behind person */}
      <div className="absolute inset-0 z-[6] flex items-center pointer-events-none">
        <h1 className="w-full uppercase relative -mt-[10vh] sm:-mt-[6vh] md:-mt-[8vh]">
          {/* Line 1 */}
          <span className="flex justify-between items-baseline w-full px-4 md:px-8">
            <span
              className="font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter break-keep whitespace-nowrap inline-flex items-center gap-[1.5vw] sm:gap-[2vw]"
              style={{ fontSize: "clamp(1.8rem, 10.4vw, 11.6vw)" }}
            >
              Every
              <BrandStar
                ref={starRef}
                outlined
                className="inline-block text-accent"
                style={{
                  width: "clamp(1.25rem, 6.2vw, 7.5vw)",
                  height: "clamp(1.25rem, 6.2vw, 7.5vw)",
                }}
              />
            </span>
            <span
              className="font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter break-keep whitespace-nowrap"
              style={{ fontSize: "clamp(1.8rem, 10.4vw, 11.6vw)" }}
            >
              design
            </span>
          </span>

          {/* Line 2 */}
          <span className="flex items-end w-full px-4 md:px-8 mt-[-1vw]">
            <span
              className="font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter break-keep"
              style={{ fontSize: "clamp(1.8rem, 10.4vw, 11.6vw)" }}
            >
              starts
              <br />
              <span className="inline-block pl-[6vw] sm:pl-[8vw] md:pl-[12vw]">with</span>
            </span>
          </span>
          <span className="sr-only"> Empathy</span>
        </h1>
      </div>

      {/* Decorative "Empathy" accent script — always visible by default for reduced motion */}
      <div className="absolute inset-0 z-[15] pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute right-[5%] md:right-[6%] top-[55%] sm:top-[60%] -translate-y-1/2 rotate-[-10deg] md:rotate-[-6deg]">
          <span
            ref={wowRef}
            className="inline-flex text-[16vw] sm:text-[15vw] md:text-[14vw] text-accent leading-[0.85] tracking-tight"
            style={{
              fontFamily: "var(--font-playball)",
              perspective: "600px",
            }}
          >
            {wowText.split("").map((char, i) => (
              <span
                key={i}
                className="wow-char inline-block"
                style={{ transformStyle: "preserve-3d" }}
              >
                {char}
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* Bottom bar: Primary CTAs left + Role right */}
      <div className="absolute bottom-0 inset-x-0 z-20 px-4 sm:px-6 md:px-8 pb-5 sm:pb-8 md:pb-12 flex flex-col-reverse sm:flex-row justify-between items-start sm:items-end gap-3 sm:gap-4 md:gap-8">
        <div ref={bottomLeftRef} className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <Button
            href="/work"
            variant="light"
            size="sm"
            trailingIcon={
              <LuArrowUpRight
                size={14}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            }
          >
            Explore work
          </Button>
          <Button
            href="#work"
            variant="ghostDark"
            size="sm"
            onClick={(e) => {
              e.preventDefault();
              smoothScrollTo("#work");
            }}
            trailingIcon={
              <LuArrowDown
                size={13}
                className="transition-transform duration-200 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            }
          >
            Scroll
          </Button>
        </div>

        <div ref={bottomRightRef} className="self-end text-right">
          <div className="h-[1px] w-8 md:w-12 bg-white/35 mb-2 md:mb-4 ml-auto" aria-hidden="true" />
          <p className="text-sm sm:text-base md:text-xl lg:text-[26px] font-light text-white">
            Senior Product Designer
          </p>
          <p className="text-[10px] sm:text-[13px] md:text-[14px] lg:text-[16px] font-light text-paper/75 mt-1 uppercase tracking-[0.12em]">
            Full-Lifecycle Product Design
          </p>
        </div>
      </div>

      {/* SVG Liquid Filter Definition */}
      <svg className="absolute w-0 h-0 pointer-events-none opacity-0" aria-hidden="true">
        <defs>
          <filter id="liquid-water-filter" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref={filterTurbulenceRef}
              type="fractalNoise"
              baseFrequency="0.015"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              ref={filterDisplacementRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>
    </section>
  );
}
