"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const wowRef = useRef<HTMLSpanElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);
  const starRef = useRef<SVGSVGElement>(null);

  const heroRef = useRef<HTMLDivElement>(null);
  const filterTurbulenceRef = useRef<SVGFETurbulenceElement>(null);
  const filterDisplacementRef = useRef<SVGFEDisplacementMapElement>(null);

  const wowText = "Empathize";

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
        delay: 0.5,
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

    // Bottom text entrance
    const rightEls = bottomRightRef.current?.children;

    if (rightEls) {
      gsap.fromTo(
        Array.from(rightEls),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          delay: 1.2,
          duration: 1.2,
          ease: "power3.out",
        }
      );
    }
  }, []);

  // Idle star rotation
  useEffect(() => {
    const star = starRef.current;
    if (!star) return;
    const tween = gsap.to(star, {
      rotation: 360,
      duration: 8,
      ease: "none",
      repeat: -1,
      transformOrigin: "center center",
    });
    return () => { tween.kill(); };
  }, []);

  // Interactive liquid glass effect tracking
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const hero = heroRef.current;
    const turb = filterTurbulenceRef.current;
    const disp = filterDisplacementRef.current;
    if (!hero || !turb || !disp) return;

    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const currentScale = { val: 0 };
    let animFrameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      hero.style.setProperty("--mouse-x", `${x}px`);
      hero.style.setProperty("--mouse-y", `${y}px`);

      // Normalize mouse coordinates to [-1, 1] range
      mouse.targetX = (x / rect.width) * 2 - 1;
      mouse.targetY = (y / rect.height) * 2 - 1;
    };

    const handleMouseEnter = () => {
      hero.style.setProperty("--overlay-opacity", "0.6");
      gsap.killTweensOf(currentScale);
      gsap.to(currentScale, {
        val: 60, // Max liquid distortion scale on hover
        duration: 1.5,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      hero.style.setProperty("--overlay-opacity", "0");
      gsap.killTweensOf(currentScale);
      gsap.to(currentScale, {
        val: 0,
        duration: 1.8,
        ease: "power2.inOut",
      });
      mouse.targetX = 0;
      mouse.targetY = 0;
    };

    hero.addEventListener("mousemove", handleMouseMove);
    hero.addEventListener("mouseenter", handleMouseEnter);
    hero.addEventListener("mouseleave", handleMouseLeave);

    // Continuous smooth animation loop
    let frameCount = 0;
    const updateFilter = () => {
      frameCount += 0.02;

      // Smooth lag interpolation for the mouse coordinates
      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;

      // Apply the active scale value
      disp.setAttribute("scale", currentScale.val.toString());

      // Morph turbulence base frequencies for dynamic liquid wave appearance
      const baseFreqX = 0.015 + mouse.x * 0.005 + Math.sin(frameCount * 0.2) * 0.002;
      const baseFreqY = 0.02 + mouse.y * 0.008 + Math.cos(frameCount * 0.25) * 0.003;
      turb.setAttribute("baseFrequency", `${baseFreqX} ${baseFreqY}`);

      animFrameId = requestAnimationFrame(updateFilter);
    };

    animFrameId = requestAnimationFrame(updateFilter);

    return () => {
      hero.removeEventListener("mousemove", handleMouseMove);
      hero.removeEventListener("mouseenter", handleMouseEnter);
      hero.removeEventListener("mouseleave", handleMouseLeave);
      cancelAnimationFrame(animFrameId);
    };
  }, []);

  return (
    <section
      id="welcome"
      ref={heroRef}
      className="relative w-full min-h-[100svh] h-[100svh] overflow-hidden bg-surface animate-fade-in"
    >
      {/* Background image */}
      <div className="absolute inset-0 z-[1] overflow-hidden">
        {/* Underlay: Clean normal background */}
        <img
          src="/bg.jpg"
          alt="Background"
          className="w-full h-full object-cover opacity-30"
        />
        {/* Overlay: Distorted background limited to mouse pointer area via CSS radial mask */}
        <img
          src="/bg.jpg"
          alt="Background Distorted"
          className="w-full h-full object-cover absolute inset-0 pointer-events-none scale-[1.08] transition-opacity duration-500 ease-out"
          style={{
            filter: "url(#liquid-water-filter)",
            maskImage: "radial-gradient(circle 180px at var(--mouse-x, -9999px) var(--mouse-y, -9999px), black 0%, rgba(0,0,0,0.6) 50%, transparent 100%)",
            WebkitMaskImage: "radial-gradient(circle 180px at var(--mouse-x, -9999px) var(--mouse-y, -9999px), black 0%, rgba(0,0,0,0.6) 50%, transparent 100%)",
            opacity: "var(--overlay-opacity, 0)",
          }}
        />
      </div>

      {/* Dark overlay */}
      <div className="absolute inset-0 z-[2] bg-black/40" />

      {/* Bottom gradient */}
      <div className="absolute inset-0 z-[3] bg-gradient-to-t from-surface via-transparent to-transparent" />

      {/* Noise texture */}
      <div
        className="absolute inset-0 z-[5] opacity-[0.15] mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            "url(https://assets.codepen.io/7558/noise-002.png)",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Person image — overlay, visually centered */}
      <div className="absolute inset-0 z-[10] flex items-end justify-center pointer-events-none overflow-hidden pb-8 md:pb-0">
        <img
          src="/person.png"
          alt="Dev Shrimali"
          fetchPriority="high"
          className="h-[65vh] sm:h-[75vh] md:h-[85vh] lg:h-[95vh] w-auto max-w-none object-contain object-bottom"
        />
      </div>

      {/* Hero heading — behind person */}
      <div
        className="absolute inset-0 z-[6] flex items-center pointer-events-none"
      >
        <div className="w-full uppercase relative -mt-[4vh] md:-mt-[8vh]">
          {/* Line 1: spread out, using clamp for typography */}
          <div className="flex justify-between items-baseline w-full px-4 sm:px-4 md:px-8">
            <span
              className="font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter break-keep whitespace-nowrap inline-flex items-center gap-[2vw]"
              style={{ fontSize: "clamp(2.5rem, 11.5vw, 12vw)" }}
            >
              Every
              <svg
                ref={starRef}
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 256 256"
                fill="none"
                className="inline-block text-accent"
                style={{ width: "clamp(1.8rem, 7vw, 8vw)", height: "clamp(1.8rem, 7vw, 8vw)" }}
              >
                <path d="M 152 70.059 L 201.539 20.519 L 235.48 54.461 L 185.941 104 L 256 104 L 256 152 L 185.941 152 L 235.48 201.539 L 201.539 235.48 L 152 185.941 L 152 256 L 104 256 L 104 185.941 L 54.46 235.48 L 20.52 201.539 L 70.059 152 L 0 152 L 0 104 L 70.059 104 L 20.519 54.46 L 54.461 20.52 L 104 70.059 L 104 0 L 152 0 Z" fill="none" stroke="currentColor" strokeWidth="8" strokeLinejoin="round" />
              </svg>
            </span>
            <span
              className="font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter break-keep whitespace-nowrap"
              style={{ fontSize: "clamp(2.5rem, 11.5vw, 12vw)" }}
            >
              design.
            </span>
          </div>

          {/* Line 2: "Start / with" left */}
          <div className="flex items-end w-full px-4 sm:px-4 md:px-8 mt-[-1vw]">
            <span
              className="font-black text-white leading-[0.9] md:leading-[0.85] tracking-tighter break-keep"
              style={{ fontSize: "clamp(2.5rem, 11.5vw, 12vw)" }}
            >
              start<br />
              <span className="inline-block pl-[6vw] sm:pl-[8vw] md:pl-[12vw]">with</span>
            </span>
          </div>
        </div>
      </div>

      {/* "Wow" accent — absolute positioned for perfect placement */}
      <div className="absolute inset-0 z-[15] pointer-events-none overflow-hidden">
        <div className="absolute right-[5%] md:right-[5%] top-[68%] md:top-[60%] -translate-y-1/2 rotate-[-12deg] md:rotate-[-6deg]">
          <span
            ref={wowRef}
            className="inline-flex text-[18vw] sm:text-[15vw] md:text-[14vw] text-accent leading-[0.85] tracking-tight"
            style={{
              fontFamily: "var(--font-playball)",
              perspective: "600px",
            }}
          >
            {wowText.split("").map((char, i) => (
              <span
                key={i}
                className="wow-char inline-block opacity-0"
                style={{ transformStyle: "preserve-3d" }}
              >
                {char}
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* Bottom text */}
      <div className="absolute bottom-0 inset-x-0 z-20 px-4 sm:px-6 md:px-8 pb-6 sm:pb-8 md:pb-12 flex flex-row justify-end items-end gap-2 md:gap-8">
        <div ref={bottomRightRef} className="text-right">
          <div className="h-[1px] w-8 md:w-12 bg-white/30 mb-2 md:mb-4 ml-auto"></div>
          <p className="text-[10px] sm:text-base md:text-xl lg:text-[28px] font-light text-white">
            Senior Product Designer
          </p>
          <p className="text-[9px] sm:text-[13px] md:text-[15px] lg:text-[17px] font-light text-neutral-400 mt-1.5 uppercase tracking-[0.12em]">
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
