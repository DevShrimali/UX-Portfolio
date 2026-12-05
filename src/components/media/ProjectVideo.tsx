"use client";
import Image from "next/image";

/**
 * Lightweight, CSP-safe preview thumbnail for video-backed case studies on /work.
 * Full interactive YouTube playback lives in VideoCover on the case-study detail page.
 */
export default function ProjectVideo({
  thumbSrc,
  alt,
}: {
  thumbSrc: string;
  alt: string;
}) {
  return (
    <div className="absolute inset-0">
      <Image
        src={thumbSrc}
        alt={alt}
        fill
        sizes="(max-width: 640px) 100vw, 320px"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
      />
    </div>
  );
}
