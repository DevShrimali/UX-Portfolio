"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { logosMetadata } from "@/data/projects";

const logoImages = logosMetadata.map((l) => l.file);
const ANIMATION_TYPES = ["slideLeft", "slideRight", "slideUp", "slideDown"];

export default function AnimatedLogoThumbnail() {
  const containerRef = useRef<HTMLDivElement>(null);
  const currentImgRef = useRef<HTMLDivElement>(null);
  const prevImgRef = useRef<HTMLDivElement>(null);

  const [currentIdx, setCurrentIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState(0);
  const [animType, setAnimType] = useState("slideLeft");
  const [trigger, setTrigger] = useState(0);

  // Cycle only while visible and when reduced motion is not preferred
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let interval: ReturnType<typeof setInterval> | null = null;

    const start = () => {
      if (interval) return;
      interval = setInterval(() => {
        setCurrentIdx((prevVal) => {
          const newIdx = (prevVal + 1) % logoImages.length;
          setPrevIdx(prevVal);
          return newIdx;
        });
        setAnimType(ANIMATION_TYPES[Math.floor(Math.random() * ANIMATION_TYPES.length)]);
        setTrigger((t) => t + 1);
      }, 3000);
    };

    const stop = () => {
      if (interval) {
        clearInterval(interval);
        interval = null;
      }
    };

    const el = containerRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: "80px" }
    );
    if (el) observer.observe(el);

    return () => {
      observer.disconnect();
      stop();
    };
  }, []);

  useEffect(() => {
    if (trigger === 0) return;

    const currentImg = currentImgRef.current;
    const prevImg = prevImgRef.current;
    if (!currentImg || !prevImg) return;

    gsap.killTweensOf([currentImg, prevImg]);
    gsap.set([currentImg, prevImg], { clearProps: "transform,opacity" });
    gsap.set(currentImg, { zIndex: 10 });
    gsap.set(prevImg, { zIndex: 5 });

    const duration = 0.75;
    const ease = "power2.inOut";

    switch (animType) {
      case "slideLeft":
        gsap.fromTo(currentImg, { xPercent: 100 }, { xPercent: 0, duration, ease });
        gsap.to(prevImg, { xPercent: -30, opacity: 0.5, duration, ease });
        break;
      case "slideRight":
        gsap.fromTo(currentImg, { xPercent: -100 }, { xPercent: 0, duration, ease });
        gsap.to(prevImg, { xPercent: 30, opacity: 0.5, duration, ease });
        break;
      case "slideUp":
        gsap.fromTo(currentImg, { yPercent: 100 }, { yPercent: 0, duration, ease });
        gsap.to(prevImg, { yPercent: -30, opacity: 0.5, duration, ease });
        break;
      case "slideDown":
        gsap.fromTo(currentImg, { yPercent: -100 }, { yPercent: 0, duration, ease });
        gsap.to(prevImg, { yPercent: 30, opacity: 0.5, duration, ease });
        break;
      default:
        gsap.fromTo(currentImg, { opacity: 0 }, { opacity: 1, duration, ease });
    }
  }, [trigger, animType]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full overflow-hidden bg-cream select-none pointer-events-none"
    >
      <div
        ref={prevImgRef}
        className="absolute inset-0"
        style={{ display: trigger === 0 ? "none" : "block" }}
      >
        <Image
          src={logoImages[prevIdx]}
          alt=""
          fill
          sizes="(max-width: 640px) 100vw, 320px"
          className="object-cover"
          aria-hidden="true"
        />
      </div>
      <div ref={currentImgRef} className="absolute inset-0">
        <Image
          src={logoImages[currentIdx]}
          alt="Brand logo showcase preview"
          fill
          sizes="(max-width: 640px) 100vw, 320px"
          className="object-cover"
        />
      </div>
    </div>
  );
}
