"use client";
import Image from "next/image";
import gsap from "gsap";
import { useGsapReveal } from "@/hooks/useGsapReveal";

export default function ParallaxImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const containerRef = useGsapReveal<HTMLDivElement>((container) => {
    const inner = container.querySelector(".parallax-inner");
    if (!inner) return;
    gsap.fromTo(
      inner,
      { yPercent: -15 },
      {
        yPercent: 15,
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  });

  return (
    <div ref={containerRef} className={`overflow-hidden relative ${className}`}>
      <div
        className="parallax-inner w-full h-[130%] absolute top-0 left-0"
        style={{ willChange: "transform" }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 45vw"
          className="object-cover"
        />
      </div>
    </div>
  );
}
