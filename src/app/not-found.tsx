import { LuArrowLeft, LuArrowUpRight } from "react-icons/lu";
import Header from "@/components/layout/Header";
import BrandStar from "@/components/ui/BrandStar";
import Button from "@/components/ui/Button";
import { identity } from "@/data/profile";

export const metadata = {
  title: "Page not found — Dev Shrimali",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="relative min-h-screen bg-paper text-ink flex flex-col items-center justify-center px-6 pt-24 pb-20 overflow-hidden outline-none"
      >
        {/* Warm glow */}
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[40rem] h-[40rem] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(closest-side, rgba(232,89,12,0.12), transparent)" }}
          aria-hidden="true"
        />

        {/* Giant 404 with orbiting star as the zero */}
        <div className="relative z-10 flex items-center gap-2 md:gap-5 mb-10" aria-hidden="true">
          <span className="font-display text-[7rem] md:text-[14rem] leading-none text-ink">4</span>
          <BrandStar
            className="w-24 h-24 md:w-44 md:h-44 text-accent"
            style={{ animation: "spin 16s linear infinite" }}
          />
          <span className="font-display text-[7rem] md:text-[14rem] leading-none text-ink">4</span>
        </div>

        <h1 className="relative z-10 font-display text-2xl md:text-4xl text-ink text-center mb-4">
          This page wandered off the <em className="italic text-accent">canvas.</em>
        </h1>
        <p className="relative z-10 text-muted text-center max-w-md mb-12 leading-relaxed">
          The link may be broken or the page moved. The work, the journey, and the
          case studies are all still right here.
        </p>

        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4">
          <Button
            href="/"
            variant="solid"
            leadingIcon={
              <LuArrowLeft
                size={15}
                className="group-hover:-translate-x-1 transition-transform"
                aria-hidden="true"
              />
            }
          >
            Back home
          </Button>
          <Button
            href="/work"
            variant="outline"
            trailingIcon={<LuArrowUpRight size={15} aria-hidden="true" />}
          >
            Browse case studies
          </Button>
        </div>

        <p className="absolute bottom-8 text-[11px] uppercase tracking-[0.18em] text-muted">
          © {new Date().getFullYear()} {identity.name}
        </p>
      </main>
    </>
  );
}
