"use client";
import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { LuX, LuChevronLeft, LuChevronRight } from "react-icons/lu";

export type LightboxCaption = {
  title: string;
  subtitle?: string;
  description?: string;
};

export default function Lightbox({
  images,
  captions,
  startIndex,
  onClose,
}: {
  images: string[];
  captions?: LightboxCaption[];
  startIndex: number;
  onClose: () => void;
}) {
  const [[current, direction], setSlide] = useState<[number, number]>([startIndex, 0]);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const prefersReduced = useReducedMotion();

  const prev = useCallback(
    () => setSlide(([c]) => [(c - 1 + images.length) % images.length, -1]),
    [images.length]
  );
  const next = useCallback(
    () => setSlide(([c]) => [(c + 1) % images.length, 1]),
    [images.length]
  );
  const goTo = useCallback(
    (idx: number) => setSlide(([c]) => [idx, idx >= c ? 1 : -1]),
    []
  );

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [tabindex]:not([tabindex="-1"])'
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

    window.addEventListener("keydown", handler);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus();
    };
  }, [onClose, prev, next]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || images.length <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx > 0) prev();
      else next();
    }
  };

  const caption = captions?.[current];
  const slideOffset = prefersReduced ? 0 : 28;

  return (
    <motion.div
      ref={dialogRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: prefersReduced ? 0.01 : 0.22 }}
      className="fixed inset-0 z-[80] bg-ink/95 backdrop-blur-sm flex flex-col items-center justify-center px-4 py-16"
      onClick={onClose}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label="Image gallery"
    >
      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full text-paper/80 hover:text-paper hover:bg-paper/10 active:scale-90 transition-all z-10"
      >
        <LuX size={22} aria-hidden="true" />
      </button>

      <p className="absolute top-6 left-1/2 -translate-x-1/2 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/75">
        {String(current + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
      </p>

      {/* Desktop/tablet side arrows */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            prev();
          }}
          aria-label="Previous image"
          className="hidden sm:flex absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 items-center justify-center text-paper/80 hover:text-paper active:scale-90 transition-all rounded-full hover:bg-paper/10 z-10"
        >
          <LuChevronLeft size={28} aria-hidden="true" />
        </button>
      )}

      <div
        className="max-w-5xl max-h-[72vh] w-full sm:px-16 flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current}
            initial={{ opacity: 0, x: direction * slideOffset, scale: prefersReduced ? 1 : 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -direction * slideOffset, scale: prefersReduced ? 1 : 0.97 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center justify-center w-full"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[current]}
              alt={caption?.title || `Gallery image ${current + 1}`}
              className="max-w-full max-h-[60vh] sm:max-h-[68vh] object-contain rounded-2xl shadow-float"
            />

            {caption && (
              <div className="mt-4 sm:mt-5 text-center max-w-xl px-2">
                <p className="font-display text-lg sm:text-xl text-paper leading-snug">
                  {caption.title}
                  {caption.subtitle && (
                    <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-accent-on-dark ml-2.5 font-semibold">
                      {caption.subtitle}
                    </span>
                  )}
                </p>
                {caption.description && (
                  <p className="text-xs sm:text-sm text-paper/75 mt-1.5 leading-relaxed">
                    {caption.description}
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            next();
          }}
          aria-label="Next image"
          className="hidden sm:flex absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-11 h-11 md:w-12 md:h-12 items-center justify-center text-paper/80 hover:text-paper active:scale-90 transition-all rounded-full hover:bg-paper/10 z-10"
        >
          <LuChevronRight size={28} aria-hidden="true" />
        </button>
      )}

      {/* Bottom controls: mobile prev/next + responsive dots */}
      {images.length > 1 && (
        <div
          className="absolute bottom-4 inset-x-4 flex items-center justify-center gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={prev}
            aria-label="Previous image"
            className="sm:hidden w-10 h-10 shrink-0 flex items-center justify-center rounded-full border border-paper/20 text-paper/85 active:scale-90 active:bg-paper/10 transition-all"
          >
            <LuChevronLeft size={20} aria-hidden="true" />
          </button>

          <div className="flex items-center justify-center overflow-x-auto max-w-[calc(100%-6rem)] sm:max-w-full">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to image ${i + 1}`}
                aria-current={i === current ? "true" : undefined}
                className="px-1 py-2.5 sm:p-2 flex items-center justify-center cursor-pointer shrink-0"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    i === current ? "bg-accent-on-dark w-5 sm:w-6" : "bg-paper/35 w-1.5 hover:bg-paper/60"
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next image"
            className="sm:hidden w-10 h-10 shrink-0 flex items-center justify-center rounded-full border border-paper/20 text-paper/85 active:scale-90 active:bg-paper/10 transition-all"
          >
            <LuChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </motion.div>
  );
}
