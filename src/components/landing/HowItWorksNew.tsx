"use client";

import { useRef, useState, useCallback, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, useSpring, type MotionValue } from "motion/react";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { BillArt, SignUpArt, UploadArt } from "@/components/landing/HowItWorksClassic";

// "How it works" as stacking cards, on one pinned stage like the folder scenes: the heading
// and the first card sit in place, then each next card slides up from the bottom over the
// previous ones (which shrink a little), the finished stack holds for a moment, and then the
// whole stage scrolls away together. The previous timeline version is kept in HowItWorksClassic.

interface Step {
  title: string;
  description: string;
  /** The card's visual: a UI mock-up... */
  art?: ReactNode;
  /** ...or a 3D render (transparent WebP in /public). When set it is used instead of `art`. */
  image?: { src: string; alt: string };
}

const STEPS: Step[] = [
  {
    title: "Sign up in seconds",
    description: "No credit card required to start. Create an account and you're in.",
    art: <SignUpArt />,
    image: { src: "/images/how-it-works/signup.webp", alt: "Glass thumbs-up" },
  },
  {
    title: "Upload your files",
    description: "Drag files or whole folders straight into your browser.",
    art: <UploadArt />,
    image: { src: "/images/how-it-works/upload.webp", alt: "Upload folder and files" },
  },
  {
    title: "Pay for what you use",
    description: "We track your usage and bill you only for the storage you fill, each month.",
    art: <BillArt />,
    image: { src: "/images/how-it-works/pay.webp", alt: "Flexible pay as you go billing" },
  },
];

// Brand-only card colours: smooth progression from deep midnight blue-tint into vibrant Tezzeract blue
const CARD_STYLES = [
  // Step 01: Subtle dark-to-deep-blue gradient
  "border border-white/10 bg-[linear-gradient(135deg,#131313_0%,#00245a_100%)] backdrop-blur-xl shadow-2xl shadow-black/60",
  // Step 02: Nudged up just slightly — richer midnight blue into sapphire
  "border border-white/15 bg-[linear-gradient(135deg,#0a1a30_0%,#003d7a_100%)] backdrop-blur-xl shadow-2xl shadow-black/60",
  // Step 03: Vibrant gradient with bright Tezzeract cyan finish
  "border border-[#00A9EE]/30 bg-[linear-gradient(135deg,#00245a_0%,#0078b5_100%)] backdrop-blur-xl shadow-2xl shadow-black/60",
];

/** How much each card underneath shrinks per card stacked on top of it. */
const SHRINK = 0.035;
/** Vertical step between stacked cards, so the edge of each one stays visible. */
const STACK_OFFSET = 24;
/** Pinned scroll (in screen heights) each new card takes to slide in, then the final hold. */
const ARRIVE = 0.7;
const HOLD = 0.5;
const PINNED = (STEPS.length - 1) * ARRIVE + HOLD;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function MagneticImage({
  image,
  index,
  reduceMotion,
}: {
  image: { src: string; alt: string };
  index: number;
  reduceMotion: boolean | null;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Soft, gentle springs for calm magnetic attraction
  const springConfig = { stiffness: 120, damping: 20, mass: 0.7 };
  const magnetX = useSpring(0, springConfig);
  const magnetY = useSpring(0, springConfig);
  const magnetRotate = useSpring(0, springConfig);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduceMotion || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Vector from center to cursor
      const deltaX = e.clientX - centerX;
      const deltaY = e.clientY - centerY;
      const distance = Math.hypot(deltaX, deltaY);

      const maxRadius = Math.max(rect.width, rect.height) * 0.75;
      if (distance < maxRadius && distance > 0) {
        // Smooth cubic ease falloff for a gentler, more gradual attraction
        const linearFactor = 1 - distance / maxRadius;
        const intensity = Math.pow(linearFactor, 1.3);
        const maxAttract = 20; // gentle maximum pull towards cursor in px

        // Pull TOWARDS cursor (normal magnetic attraction)
        const pullX = (deltaX / distance) * intensity * maxAttract;
        const pullY = (deltaY / distance) * intensity * maxAttract;
        const tilt = (deltaX / distance) * intensity * 3; // subtle tilt towards cursor

        magnetX.set(pullX);
        magnetY.set(pullY);
        magnetRotate.set(tilt);
      } else {
        magnetX.set(0);
        magnetY.set(0);
        magnetRotate.set(0);
      }
    },
    [reduceMotion, magnetX, magnetY, magnetRotate]
  );

  const handleMouseLeave = useCallback(() => {
    magnetX.set(0);
    magnetY.set(0);
    magnetRotate.set(0);
  }, [magnetX, magnetY, magnetRotate]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative flex w-full justify-center lg:justify-end items-center lg:w-[50%] xl:w-[52%] py-4 cursor-pointer"
    >
      {/* Soft ambient glow behind the floating element */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute h-[260px] w-[260px] sm:h-[280px] sm:w-[280px] lg:h-[320px] lg:w-[320px] rounded-full bg-[#00A9EE]/15 blur-[50px] sm:blur-[60px]"
        style={{
          x: magnetX,
          y: magnetY,
        }}
        animate={
          reduceMotion
            ? undefined
            : {
                scale: [0.9, 1.15, 0.9],
                opacity: [0.25, 0.45, 0.25],
              }
        }
        transition={{
          duration: 5.5 + index * 0.7,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />

      {/* Outer wrapper handles the magnetic pull towards cursor. It also carries the Hard Light
          blend (same as the security shield): the animated wrappers inside it are their own
          stacking contexts, so the blend has to sit here to reach the card behind. */}
      <motion.div
        style={{
          x: magnetX,
          y: magnetY,
          rotate: magnetRotate,
        }}
        className="will-change-transform flex justify-center items-center w-full mix-blend-hard-light"
      >
        {/* Inner container handles the continuous organic sine-wave levitation */}
        <motion.div
          className="relative flex items-center justify-center will-change-transform"
          animate={
            reduceMotion
              ? undefined
              : {
                  y: [-10, 10, -10],
                  x: [-3, 3, -3],
                  rotate: [-1.2, 1.2, -1.2],
                }
          }
          transition={{
            duration: 5.2 + index * 0.6,
            ease: "easeInOut",
            repeat: Infinity,
          }}
        >
          <Image
            src={image.src}
            alt={image.alt}
            width={1024}
            height={1024}
            priority={index === 0}
            sizes="(min-width: 1280px) 500px, (min-width: 1024px) 420px, (min-width: 640px) 340px, 85vw"
            className="h-auto w-[270px] xs:w-[300px] sm:w-[340px] md:w-[360px] lg:w-[420px] xl:w-[500px] max-w-[90vw] lg:max-h-[min(500px,calc(100svh-var(--stack-top)-72px-9rem))] object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.45)] drop-shadow-[0_15px_30px_rgba(0,169,238,0.22)] select-none pointer-events-none transition-transform duration-300"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function StackCard({
  step,
  index,
  progress,
}: {
  step: Step;
  index: number;
  progress: MotionValue<number>;
}) {
  const reduceMotion = useReducedMotion();
  const total = STEPS.length;

  // Card 0 starts in place; card i slides up during its own share of the pinned scroll.
  const arrival = (p: number) => {
    if (index === 0) return 1;
    const start = ((index - 1) * ARRIVE) / PINNED;
    return clamp01((p - start) / (ARRIVE / PINNED));
  };
  // From 100vh below its stacked spot up to the spot itself, at scroll speed.
  const y = useTransform(progress, (p) => `${(1 - arrival(p)) * 100}vh`);
  // Shrinks as each later card lands on top of it.
  const scale = useTransform(progress, (p) => {
    let covered = 0;
    for (let j = index + 1; j < total; j++) {
      const start = ((j - 1) * ARRIVE) / PINNED;
      covered += clamp01((p - start) / (ARRIVE / PINNED));
    }
    return 1 - covered * SHRINK;
  });

  return (
    <motion.div
      className="absolute inset-x-0 origin-top px-4 sm:px-6 lg:px-8"
      style={{
        top: `calc(var(--stack-top) + ${index * STACK_OFFSET}px)`,
        y,
        scale: reduceMotion ? 1 : scale,
        zIndex: index + 1,
      }}
    >
      <div
        className={`mx-auto relative overflow-hidden flex w-full max-w-5xl xl:max-w-6xl flex-col rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] px-5 py-7 sm:p-10 lg:p-16 min-h-[460px] sm:min-h-[500px] lg:h-[calc(100svh-var(--stack-top)-72px)] lg:min-h-[340px] lg:max-h-[560px] lg:flex-row items-center justify-between lg:justify-between text-center lg:text-left gap-4 sm:gap-6 lg:gap-12 ${CARD_STYLES[index]}`}
      >
        {/* Text details: Centered on mobile & tablet, left-aligned on desktop */}
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left z-10 max-w-xl shrink-0">
          <span className="hidden lg:inline-block text-xs font-medium sm:text-sm uppercase tracking-widest text-white/40">
            Step 0{index + 1}
          </span>
          <h3 className="mt-1 lg:mt-3 text-2xl sm:text-3xl lg:text-4xl xl:text-[44px] font-normal tracking-tight text-white leading-[1.2]">
            {step.title}
          </h3>
          <TezzeractText
            as="p"
            className="mx-auto mt-2 sm:mt-3 lg:mt-4 max-w-xs sm:max-w-md text-sm sm:text-base lg:text-lg text-white/60 font-light leading-relaxed lg:mx-0"
          >
            {step.description}
          </TezzeractText>
        </div>

        {/* 3D Visual: Centered on mobile & tablet, right-aligned on desktop with gentle magnetic attraction */}
        {step.image ? (
          <MagneticImage image={step.image} index={index} reduceMotion={reduceMotion} />
        ) : (
          <div className="mx-auto flex w-full max-w-sm justify-center lg:mx-0 lg:w-[50%] lg:max-w-none lg:justify-end">
            {step.art}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function HowItWorksNew() {
  const trackRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  return (
    // The track is one screen plus the pinned scroll; the stage inside it stays put until the
    // track ends, then everything on it scrolls away together.
    <section
      ref={trackRef}
      className="relative [--stack-top:calc(18vh+80px)] sm:[--stack-top:calc(6vh+156px)] lg:[--stack-top:calc(7vh+146px)]"
      style={{ height: `${(1 + PINNED) * 100}vh` }}
    >
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-start">
        <div className="mx-auto max-w-5xl px-6 pt-[calc(3.5vh+80px)] sm:pt-[calc(7vh+48px)] text-center">
          <h2 className="tz-heading text-2xl sm:text-4xl md:text-5xl font-light tracking-tight">
            Up and running in three steps
          </h2>
        </div>

        {STEPS.map((step, i) => (
          <StackCard key={step.title} step={step} index={i} progress={scrollYProgress} />
        ))}
      </div>
    </section>
  );
}
