"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

// A decorative 3D render with the same behaviour as the "How it works" step-card images: it floats
// gently, is pulled a little toward the cursor, glows softly behind, and is blended with Hard
// Light. It listens to the cursor on the window (rather than on itself) so it never blocks
// clicks on whatever it overlaps.

/** The page, panel and row renders (public/images/solutions, product, teams, industries, rows) are drawn with
 *  generous padding, so they are shown 30% larger than the box they sit in. Anything saved in those
 *  folders gets the same size-up automatically. The scale is applied to the element that carries the
 *  Hard Light blend, not to this component's outer box: a transform on the outer box would turn it into
 *  its own stacking context and the blend would no longer reach the card or page behind the image. */
const HERO_RENDER = /^\/images\/(solutions|product|teams|industries|rows)\//;

interface FloatingImageProps {
  src: string;
  alt: string;
  /** Position and size (the box the image fills). */
  className: string;
  /** Offsets the float timing so two images do not move in step. */
  index?: number;
  priority?: boolean;
  /** Rendered width hint for next/image; raise it for large renders. */
  sizes?: string;
}

export default function FloatingImage({ src, alt, className, index = 0, priority, sizes = "260px" }: FloatingImageProps) {
  const reduceMotion = useReducedMotion();
  const grow = HERO_RENDER.test(src) ? 1.3 : 1;
  const boxRef = useRef<HTMLDivElement>(null);

  const spring = { stiffness: 120, damping: 20, mass: 0.7 };
  const magnetX = useSpring(0, spring);
  const magnetY = useSpring(0, spring);
  const magnetRotate = useSpring(0, spring);

  useEffect(() => {
    if (reduceMotion) return;

    const reset = () => {
      magnetX.set(0);
      magnetY.set(0);
      magnetRotate.set(0);
    };

    const onMove = (e: MouseEvent) => {
      const box = boxRef.current;
      if (!box) return;
      const rect = box.getBoundingClientRect();
      const dx = e.clientX - (rect.left + rect.width / 2);
      const dy = e.clientY - (rect.top + rect.height / 2);
      const distance = Math.hypot(dx, dy);
      const maxRadius = Math.max(rect.width, rect.height) * 0.75;

      if (distance > 0 && distance < maxRadius) {
        const intensity = Math.pow(1 - distance / maxRadius, 1.3);
        magnetX.set((dx / distance) * intensity * 20);
        magnetY.set((dy / distance) * intensity * 20);
        magnetRotate.set((dx / distance) * intensity * 3);
      } else {
        reset();
      }
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", reset);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", reset);
    };
  }, [reduceMotion, magnetX, magnetY, magnetRotate]);

  return (
    <div ref={boxRef} aria-hidden={alt === ""} className={cn("pointer-events-none absolute z-20", className)}>
      {/* Soft ambient glow behind the image */}
      <motion.div
        aria-hidden="true"
        className={cn("absolute rounded-full bg-[#00A9EE]/15 blur-[50px]", grow > 1 ? "-inset-[4%]" : "inset-[12%]")}
        style={{ x: magnetX, y: magnetY }}
        animate={reduceMotion ? undefined : { scale: [0.9, 1.15, 0.9], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 5.5 + index * 0.7, ease: "easeInOut", repeat: Infinity }}
      />

      {/* Magnetic pull. The Hard Light blend sits on this wrapper: the animated element inside it is
          its own stacking context, so the blend has to be here to reach what is behind the image. */}
      <motion.div
        className="h-full w-full will-change-transform mix-blend-hard-light"
        style={{ x: magnetX, y: magnetY, rotate: magnetRotate, scale: grow }}
      >
        {/* Continuous floating motion */}
        <motion.div
          className="h-full w-full will-change-transform"
          animate={reduceMotion ? undefined : { y: [-10, 10, -10], x: [-3, 3, -3], rotate: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 5.2 + index * 0.6, ease: "easeInOut", repeat: Infinity }}
        >
          <Image
            src={src}
            alt={alt}
            width={1024}
            height={1024}
            priority={priority}
            sizes={sizes}
            className="h-full w-full select-none object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.45)] drop-shadow-[0_15px_30px_rgba(0,169,238,0.22)]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
