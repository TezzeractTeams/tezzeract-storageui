"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// The words of each h2 come in one after another, from a soft blur and a few pixels low, the first
// time the heading is scrolled into view.
const KEYFRAMES = [
  { opacity: 0, filter: "blur(5px)", translate: "0 6px" },
  { opacity: 1, filter: "blur(0px)", translate: "0 0" },
];
const DURATION_MS = 1400;
const STAGGER_MS = 110;
const EASING = "cubic-bezier(0.16, 1, 0.3, 1)";

/** Wraps every word in its own span and returns a function that puts the original text back. The
 *  original text nodes are kept and reinserted, so React still owns the same nodes afterwards. */
function splitWords(heading: HTMLElement) {
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);

  const words: HTMLSpanElement[] = [];
  const swaps = texts.map((text) => {
    const parts = (text.nodeValue ?? "")
      .split(/(\s+)/)
      .filter(Boolean)
      .map((part) => {
        if (/^\s+$/.test(part)) return document.createTextNode(part);
        const word = document.createElement("span");
        word.textContent = part;
        word.style.display = "inline-block";
        // Room for descenders, which a gradient fill would otherwise clip.
        word.style.paddingBottom = "0.15em";
        word.style.marginBottom = "-0.15em";
        words.push(word);
        return word;
      });
    text.replaceWith(...parts);
    return { text, parts };
  });

  const restore = () => {
    for (const { text, parts } of swaps) {
      parts[0]?.parentNode?.insertBefore(text, parts[0]);
      parts.forEach((part) => part.remove());
    }
  };
  return { words, restore };
}

/** Animates the heading word by word. Returns a function that ends it at once. */
function reveal(heading: HTMLElement) {
  const gradient = getComputedStyle(heading).backgroundImage;
  const box = heading.getBoundingClientRect();
  const { words, restore } = splitWords(heading);

  // A gradient clipped to the heading's text does not paint into moving children, so each word
  // carries its own slice of the same gradient while it animates.
  if (gradient !== "none") {
    const slices = words.map((word) => {
      const r = word.getBoundingClientRect();
      return { word, x: r.left - box.left, y: r.top - box.top };
    });
    heading.style.setProperty("background-image", "none", "important");
    for (const { word, x, y } of slices) {
      word.style.backgroundImage = gradient;
      word.style.backgroundSize = `${box.width}px ${box.height}px`;
      word.style.backgroundPosition = `${-x}px ${-y}px`;
      word.style.backgroundRepeat = "no-repeat";
      word.style.backgroundClip = "text";
      word.style.setProperty("-webkit-background-clip", "text");
    }
  }
  delete heading.dataset.reveal;

  const animations = words.map((word, i) =>
    word.animate(KEYFRAMES, { duration: DURATION_MS, delay: i * STAGGER_MS, easing: EASING, fill: "backwards" }),
  );

  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    animations.forEach((animation) => animation.cancel());
    restore();
    if (gradient !== "none") heading.style.removeProperty("background-image");
  };
  Promise.all(animations.map((animation) => animation.finished)).then(finish, () => {});
  return finish;
}

export default function HeadingReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const seen = new WeakSet<Element>();
    const running: (() => void)[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { isIntersecting, target } of entries) {
          if (!isIntersecting) continue;
          observer.unobserve(target);
          running.push(reveal(target as HTMLElement));
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const watch = () => {
      document.querySelectorAll<HTMLElement>("h2").forEach((heading) => {
        // Headings with their own scroll animation set these inline; leave them alone.
        if (seen.has(heading) || heading.style.opacity || heading.style.transform) return;
        seen.add(heading);
        // Hidden until it is reached (see globals.css).
        heading.dataset.reveal = "pending";
        observer.observe(heading);
      });
    };
    watch();

    // Pages can add headings after this runs, for example when moving between pages.
    const added = new MutationObserver(watch);
    added.observe(document.body, { childList: true, subtree: true });

    return () => {
      added.disconnect();
      observer.disconnect();
      running.forEach((finish) => finish());
      document.querySelectorAll<HTMLElement>("h2[data-reveal]").forEach((heading) => {
        delete heading.dataset.reveal;
      });
    };
  }, [pathname]);

  return null;
}
