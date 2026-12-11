"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { initials } from "@/lib/team";

interface Testimonial {
  quote: string;
  name: string;
  role: string;
  /** Social handle shown under the photo, e.g. "@name". */
  handle?: string;
  photo?: string;
}

const ARROW =
  "flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-white transition-colors hover:border-[#00A9EE]/60 hover:text-[#B6E6FA] sm:absolute sm:top-1/2 sm:h-12 sm:w-12 sm:-translate-y-1/2";

// How long each quote stays before the next one slides in.
const DELAY_MS = 5_000;

// One large centred quote at a time. It moves on by itself, and holds still while someone is
// pointing at it or tabbing through it, and for people who prefer reduced motion.
export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const current = items[index]!;
  const go = (step: number) => setIndex((i) => (i + step + items.length) % items.length);

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const playing = items.length > 1 && !hovered && !focused && !reduceMotion;

  // Restarts on every change of quote, so using the arrows or dots gives a full five seconds.
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => setIndex((i) => (i + 1) % items.length), DELAY_MS);
    return () => clearTimeout(timer);
  }, [playing, index, items.length]);

  const many = items.length > 1;

  return (
    <div
      className="relative mx-auto mt-10 max-w-5xl text-center xl:max-w-6xl"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      // Keyboard focus only: a mouse click on an arrow shouldn't stop the rotation for good.
      onFocus={(e) => setFocused(e.target.matches(":focus-visible"))}
      onBlur={() => setFocused(false)}
    >
      {/* Screen readers hear changes only when the visitor makes them. */}
      <div aria-live={playing ? "off" : "polite"} className="flex min-h-[340px] items-center justify-center sm:px-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.figure
            key={index}
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex flex-col items-center"
          >
            <span className="relative flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/[0.06] text-base font-medium text-white">
              {current.photo ? (
                <Image src={current.photo} alt="" fill sizes="56px" className="object-cover" />
              ) : (
                initials(current.name)
              )}
            </span>
            {current.handle && <span className="mt-4 text-base text-white/60">{current.handle}</span>}
            <blockquote className="mt-6 max-w-3xl text-balance text-2xl font-light leading-snug tracking-tight text-white sm:text-3xl lg:text-4xl lg:leading-[1.3]">
              “{current.quote}”
            </blockquote>
            <figcaption className="mt-8">
              <span className="block text-base font-medium text-white">{current.name}</span>
              <span className="mt-1 block text-base text-white/40">{current.role}</span>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* On phones the arrows sit either side of the dots; wider screens move them to the sides. */}
      {many && (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button type="button" aria-label="Previous quote" onClick={() => go(-1)} className={`${ARROW} sm:left-0`}>
            <ChevronLeft aria-hidden className="h-5 w-5" />
          </button>
          <div className="flex gap-2">
            {items.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show quote ${i + 1} of ${items.length}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                  i === index ? "w-6 bg-[#00A9EE]" : "w-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
          <button type="button" aria-label="Next quote" onClick={() => go(1)} className={`${ARROW} sm:right-0`}>
            <ChevronRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
      )}
    </div>
  );
}
