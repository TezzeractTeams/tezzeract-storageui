"use client";

import { useRef, useCallback, useEffect, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "motion/react";
import { TezzeractText } from "@/components/ui/TezzeractText";

// Comparison section: a tidy cloud of Tezzeract pills next to a messy, faded cloud of what
// typical subscription storage brings. Positions are percentages of the card (pill centre),
// so the layout scales from phones to desktop. No competitor or price is named.

type Variant = "light" | "dark" | "blue";

interface Pill {
  label: string;
  x: number;
  y: number;
  rotate: number;
  variant?: Variant;
  /** Where it flies in from, in px relative to its final spot. */
  from: [number, number];
}

const OURS: Pill[] = [
  { label: "Pay per GB", x: 50, y: 11, rotate: -4, variant: "light", from: [-90, -60] },
  { label: "No subscription", x: 30, y: 25, rotate: 3, variant: "dark", from: [-120, 30] },
  { label: "Cancel anytime", x: 70, y: 29, rotate: -6, variant: "blue", from: [110, -40] },
  { label: "No minimums", x: 34, y: 42, rotate: 2, variant: "light", from: [-100, 70] },
  { label: "Only what you store", x: 64, y: 50, rotate: 4, variant: "dark", from: [120, 30] },
  { label: "Scale up or down", x: 30, y: 62, rotate: -3, variant: "blue", from: [-110, 60] },
  { label: "Pay for what you use", x: 68, y: 71, rotate: 2, variant: "light", from: [100, 90] },
  { label: "Delete files, pay less", x: 46, y: 85, rotate: -2, variant: "dark", from: [10, 110] },
];

const THEIRS: Pill[] = [
  { label: "Fixed monthly tier", x: 46, y: 11, rotate: 4, from: [60, -50] },
  { label: "Paying for unused space", x: 58, y: 26, rotate: -3, from: [-70, -20] },
  { label: "Overage fees", x: 30, y: 40, rotate: 5, from: [50, 40] },
  { label: "Forced upgrades", x: 66, y: 51, rotate: -5, from: [-60, 50] },
  { label: "Annual lock-in", x: 34, y: 63, rotate: 3, from: [70, 70] },
  { label: "Cancellation hassle", x: 62, y: 73, rotate: -4, from: [-50, 90] },
  { label: "Minimum commitment", x: 46, y: 86, rotate: 2, from: [40, 100] },
];

const VARIANTS: Record<Variant | "muted", string> = {
  light: "bg-white text-neutral-800 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)]",
  dark: "border border-white/10 bg-[#0b1f33] text-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.6)]",
  blue: "bg-[#1A5AFF] text-white shadow-[0_8px_24px_-6px_rgba(31,125,255,0.6)]",
  muted: "border border-white/10 bg-white/[0.05] text-white/35",
};

function FlyingPill({
  pill,
  index,
  progress,
  muted,
  isMagnetic,
  cursorPos,
  containerRef,
}: {
  pill: Pill;
  index: number;
  progress: MotionValue<number>;
  muted?: boolean;
  isMagnetic?: boolean;
  cursorPos?: { x: number; y: number } | null;
  containerRef?: React.RefObject<HTMLDivElement | null>;
}) {
  const reduceMotion = useReducedMotion();

  // Soft spring config for gentle magnetic attraction on Tezzeract pills
  const springConfig = { stiffness: 150, damping: 20, mass: 0.6 };
  const magnetX = useSpring(0, springConfig);
  const magnetY = useSpring(0, springConfig);
  const magnetRotate = useSpring(0, springConfig);

  useEffect(() => {
    if (!isMagnetic || reduceMotion || !cursorPos || !containerRef?.current) {
      magnetX.set(0);
      magnetY.set(0);
      magnetRotate.set(0);
      return;
    }

    const rect = containerRef.current.getBoundingClientRect();
    // Pill's rest position in container coordinates (px)
    const pillPxX = (pill.x / 100) * rect.width;
    const pillPxY = (pill.y / 100) * rect.height;

    // Distance vector from pill to cursor
    const deltaX = cursorPos.x - pillPxX;
    const deltaY = cursorPos.y - pillPxY;
    const distance = Math.hypot(deltaX, deltaY);

    // Wide multi-chip magnetic field radius
    const fieldRadius = 180;
    if (distance < fieldRadius && distance > 0) {
      const factor = 1 - distance / fieldRadius;
      const intensity = Math.pow(factor, 1.4);
      const maxPull = 22; // max pull toward cursor

      magnetX.set((deltaX / distance) * intensity * maxPull);
      magnetY.set((deltaY / distance) * intensity * maxPull);
      magnetRotate.set((deltaX / distance) * intensity * 7);
    } else {
      magnetX.set(0);
      magnetY.set(0);
      magnetRotate.set(0);
    }
  }, [cursorPos, isMagnetic, reduceMotion, pill.x, pill.y, containerRef, magnetX, magnetY, magnetRotate]);

  // Each pill settles slightly after the one before it.
  const reveal = useTransform(progress, (p) => {
    const t = Math.min(1, Math.max(0, (p - index * 0.05) / 0.55));
    return t * t * (3 - 2 * t);
  });
  const x = useTransform(reveal, (e) => (reduceMotion ? 0 : pill.from[0] * (1 - e)));
  const y = useTransform(reveal, (e) => (reduceMotion ? 0 : pill.from[1] * (1 - e)));
  const rotate = useTransform(reveal, (e) =>
    reduceMotion ? pill.rotate : pill.rotate + (muted ? -1 : 1) * 14 * (1 - e),
  );
  const opacity = useTransform(reveal, (e) => (reduceMotion ? 1 : e));

  return (
    <div
      className={`absolute -translate-x-1/2 -translate-y-1/2 p-2 pointer-events-none ${isMagnetic ? "z-10" : ""}`}
      style={{ left: `${pill.x}%`, top: `${pill.y}%` }}
    >
      <motion.div style={{ x, y, rotate, opacity }}>
        <motion.div
          style={
            isMagnetic
              ? {
                  x: magnetX,
                  y: magnetY,
                  rotate: magnetRotate,
                }
              : undefined
          }
          className="will-change-transform"
        >
          {/* The faded pills keep drifting a little, like clutter that never settles. */}
          <motion.span
            className={`block whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium sm:text-sm select-none transition-shadow duration-300 ${
              VARIANTS[muted ? "muted" : (pill.variant ?? "light")]
            }`}
            animate={muted && !reduceMotion ? { y: [0, -4, 0, 3, 0] } : undefined}
            transition={
              muted
                ? { duration: 5 + (index % 3), repeat: Infinity, ease: "easeInOut", delay: index * 0.4 }
                : undefined
            }
          >
            {pill.label}
          </motion.span>
        </motion.div>
      </motion.div>
    </div>
  );
}

function PillCard({
  pills,
  muted,
  isMagnetic,
  className,
}: {
  pills: Pill[];
  muted?: boolean;
  isMagnetic?: boolean;
  className: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number } | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 92%", "start 40%"] });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setCursorPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setCursorPos(null);
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={isMagnetic ? handleMouseMove : undefined}
      onMouseLeave={isMagnetic ? handleMouseLeave : undefined}
      className={`relative h-[380px] sm:h-[430px] lg:h-[460px] overflow-hidden rounded-[28px] sm:rounded-[36px] lg:rounded-[40px] ${
        isMagnetic ? "cursor-default" : ""
      } ${className}`}
    >
      {pills.map((pill, i) => (
        <FlyingPill
          key={pill.label}
          pill={pill}
          index={i}
          progress={scrollYProgress}
          muted={muted}
          isMagnetic={isMagnetic}
          cursorPos={cursorPos}
          containerRef={ref}
        />
      ))}
    </div>
  );
}

export default function Pricing() {
  return (
    <section id="pricing" className="overflow-x-clip px-6 py-20 text-center">
      <h2 className="tz-heading text-3xl md:text-[40px] md:leading-[1.15]">A bill that follows your files</h2>
      <TezzeractText as="p" className="mx-auto mt-3 max-w-md opacity-70">
        No plan to outgrow, no space you pay for and never use. Just the storage you actually fill,
        billed monthly.
      </TezzeractText>

      <div className="mx-auto mt-12 grid w-full max-w-5xl xl:max-w-6xl gap-8 md:grid-cols-2 md:gap-8">
        <div>
          <span className="inline-flex rounded-full border border-[#00A9EE]/40 bg-[#00A9EE]/10 px-4 py-1.5 text-sm">
            The <strong className="mx-1 font-semibold">ToteDrive</strong> way
          </span>
          <PillCard
            pills={OURS}
            isMagnetic
            className="mt-4 border border-[#1A5AFF]/30 bg-[linear-gradient(180deg,#123f73_0%,#0b2a4d_100%)] shadow-[0_0_60px_-20px_rgba(31,125,255,0.6)]"
          />
        </div>
        <div>
          <span className="inline-flex rounded-full border border-white/10 px-4 py-1.5 text-sm opacity-60">
            Typical subscription storage
          </span>
          <PillCard pills={THEIRS} muted className="mt-4 border border-white/10 bg-white/[0.03]" />
        </div>
      </div>

      <TezzeractText as="p" className="mx-auto mt-10 max-w-md text-sm opacity-60">
        No minimums. No subscription. Cancel anytime — there&apos;s nothing to cancel.
      </TezzeractText>
    </section>
  );
}
