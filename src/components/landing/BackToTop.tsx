"use client";

import type Lenis from "lenis";
import { ArrowUp } from "lucide-react";

/** Pill in the footer that glides back to the top, through the page's smooth scroll when it runs. */
export default function BackToTop() {
  const toTop = () => {
    const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.4 });
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pr-4 pl-1.5 text-sm text-white/70 transition-colors hover:border-white/20 hover:text-white"
    >
      <span className="grid size-7 place-items-center rounded-full bg-white/10 transition-colors group-hover:bg-[#1A5AFF]">
        <ArrowUp className="size-3.5" strokeWidth={2} aria-hidden />
      </span>
      Back to top
    </button>
  );
}
