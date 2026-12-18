import type Lenis from "lenis";

/** Glide an element to `offset` px below the top of the screen, through the page's smooth scroll
 *  when it is running, and instantly for people who prefer reduced motion. */
export function scrollToElement(el: HTMLElement, offset = 110) {
  const lenis = (window as Window & { __lenis?: Lenis }).__lenis;
  if (lenis) {
    lenis.scrollTo(el, { offset: -offset, duration: 1.2 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: reduce ? "auto" : "smooth" });
}
