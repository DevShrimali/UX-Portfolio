"use client";
import { useState } from "react";
import gsap from "gsap";
import { motion, AnimatePresence } from "framer-motion";
import { LuCheck, LuCopy } from "react-icons/lu";
import Magnetic from "@/components/ui/Magnetic";
import BrandStar from "@/components/ui/BrandStar";
import { useGsapReveal } from "@/hooks/useGsapReveal";
import { identity, socials } from "@/data/profile";

function ContactEmail() {
  const [copied, setCopied] = useState(false);
  const email = identity.email;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable — mailto link still works */
    }
  };

  return (
    <div className="relative inline-flex max-w-full items-center justify-center gap-2.5 sm:gap-4">
      <a
        href={`mailto:${email}`}
        className="font-display text-lg sm:text-2xl md:text-4xl text-paper border-b border-paper/35 pb-1 sm:pb-1.5 hover:text-accent-on-dark hover:border-accent-on-dark transition-colors break-all sm:break-normal"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        className={`shrink-0 flex items-center justify-center w-11 h-11 rounded-full border transition-all duration-200 active:scale-90 ${
          copied
            ? "border-accent-on-dark/60 bg-accent-on-dark/15 text-accent-on-dark"
            : "border-paper/25 text-paper/80 hover:text-accent-on-dark hover:border-accent-on-dark/60"
        }`}
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0.4, rotate: -35, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ type: "spring", stiffness: 500, damping: 24 }}
            >
              <LuCheck size={16} aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <LuCopy size={16} aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </button>
      <AnimatePresence>
        {copied && (
          <motion.span
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-9 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] uppercase tracking-[0.15em] text-accent-on-dark font-semibold pointer-events-none"
          >
            Copied to clipboard
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Footer() {
  const innerRef = useGsapReveal<HTMLDivElement>((container) => {
    gsap.fromTo(
      container.querySelectorAll(".ft-item"),
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: container, start: "top 80%", once: true },
      }
    );
  });

  return (
    <footer id="contact" className="relative bg-surface overflow-hidden">
      {/* Faint rotating star backdrop */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.05]"
        style={{ width: "min(70vw, 56rem)", height: "min(70vw, 56rem)" }}
        aria-hidden="true"
      >
        <BrandStar
          className="w-full h-full text-accent"
          style={{ animation: "spin 40s linear infinite" }}
        />
      </div>

      <div
        ref={innerRef}
        className="relative z-10 max-w-5xl mx-auto px-5 sm:px-6 md:px-10 py-20 md:py-36 flex flex-col items-center text-center"
      >
        <p className="ft-item text-[11px] uppercase tracking-[0.22em] text-paper/75 mb-6 md:mb-8">
          Have a complex problem worth designing for?
        </p>

        <h2 className="ft-item font-display text-[clamp(2.4rem,10vw,6rem)] leading-[1.02] md:leading-[0.98] tracking-tight text-paper mb-10 md:mb-12">
          Let&apos;s make it{" "}
          <em className="italic text-accent-on-dark">make sense.</em>
        </h2>

        <div className="ft-item mb-16">
          <ContactEmail />
        </div>

        {/* Socials */}
        <div className="ft-item flex flex-wrap items-center justify-center gap-3.5">
          {socials.map((s) => (
            <Magnetic key={s.label} strength={0.25}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="flex items-center justify-center w-12 h-12 rounded-full border border-white/15 text-paper/85 bg-white/[0.06] shadow-pill hover:bg-accent-text hover:border-accent-text hover:text-paper hover:-translate-y-0.5 hover:shadow-accent transition-all duration-300"
              >
                <s.icon size={17} aria-hidden="true" />
              </a>
            </Magnetic>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-paper/15">
        <div className="max-w-[90rem] mx-auto px-5 md:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] uppercase tracking-[0.18em] text-paper/70">
          <p>© {new Date().getFullYear()} {identity.name}. All rights reserved.</p>
          <p>
            {identity.role} · {identity.location.split(",")[0]}
          </p>
        </div>
      </div>
    </footer>
  );
}
