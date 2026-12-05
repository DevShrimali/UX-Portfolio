"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import BrandStar from "./BrandStar";

/**
 * Infinite horizontal word band on the accent color.
 * Words are separated by spinning asterisks.
 */
export default function Marquee({
  words,
  speed = 50,
}: {
  words: string[];
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tween = gsap.to(track, {
      xPercent: -50,
      duration: speed,
      ease: "none",
      repeat: -1,
    });
    return () => { tween.kill(); };
  }, [speed]);

  const items = () =>
    words.map((word, i) => (
      <span key={i} className="flex items-center shrink-0">
        <span className="font-display italic text-2xl sm:text-3xl md:text-[3.4vw] tracking-tight text-paper mx-4 sm:mx-6 md:mx-7">
          {word}
        </span>
        <BrandStar
          className="w-5 h-5 sm:w-6 sm:h-6 md:w-9 md:h-9 text-ink/30 shrink-0"
          style={{ animation: "spin 10s linear infinite" }}
        />
      </span>
    ));

  return (
    <div className="overflow-hidden w-full py-7 md:py-9 bg-accent" aria-hidden>
      <div ref={trackRef} className="flex items-center w-max">
        <div className="flex items-center">{items()}</div>
        <div className="flex items-center">{items()}</div>
      </div>
    </div>
  );
}
