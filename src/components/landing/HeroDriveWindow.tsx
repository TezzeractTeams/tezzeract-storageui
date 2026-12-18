"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import DriveApp, { CARD_RATIO, PROJECT_FILES } from "@/components/product/DriveApp";
import FolderCard from "@/components/product/FolderCard";
import { isMobile } from "@/components/landing/heroSceneMath";

// Last part of the hero scroll scene: a real ToteDrive window rises from the bottom of the stage
// and the hero's folder lands in an empty slot among its folders, where it turns into the app's own
// folder card. The slot is the second folder, which sits almost on the stage's centre line, so the
// folder hardly moves sideways. The app itself is DriveApp.

/** Where the risen window's top edge sits, measured from the top of the stage. */
export const windowTop = (width: number) => (isMobile(width) ? 104 : 116);

// The window can run past the bottom of the stage, so it fades out instead of ending on a hard line.
const FADE = "linear-gradient(to bottom, #000 0%, #000 66%, transparent 98%)";

export default function HeroDriveWindow({
  y,
  rise,
  swap,
  slotX,
  slotTop,
  slotW,
  slotH,
}: {
  /** Top edge of the window, from the top of the stage. */
  y: MotionValue<number>;
  /** 0 = below the stage, 1 = risen. */
  rise: MotionValue<number>;
  /** 0 = landing slot empty, 1 = the landed folder has turned into the app's folder card. */
  swap: MotionValue<number>;
  /** Written here: the landing slot's centre from the window's centre line, and its top, width and height, in px. */
  slotX: MotionValue<number>;
  slotTop: MotionValue<number>;
  slotW: MotionValue<number>;
  slotH: MotionValue<number>;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      if (!frame.current || !slot.current) return;
      const f = frame.current.getBoundingClientRect();
      const s = slot.current.getBoundingClientRect();
      slotX.set(s.left + s.width / 2 - (f.left + f.width / 2));
      slotTop.set(s.top - f.top);
      slotW.set(s.width);
      slotH.set(s.height);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (frame.current) observer.observe(frame.current);
    return () => observer.disconnect();
  }, [slotX, slotTop, slotW, slotH]);

  const opacity = useTransform(() => Math.min(1, rise.get() * 2.5));
  // By now the hero's folder looks just like the card, so they trade places at once and only the
  // card's text fades in. (Cross-fading the two showed the sheet through the half-clear front.)
  const landed = useTransform((): number => (swap.get() > 0 ? 1 : 0));

  return (
    <motion.div
      aria-hidden
      className="absolute inset-x-0 top-0 z-0 flex justify-center px-4 md:px-8"
      style={{ y, opacity }}
    >
      {/* Soft brand-blue glow behind the frame. */}
      <div className="pointer-events-none absolute left-1/2 top-[8%] h-[60%] w-[80%] max-w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,169,238,0.35),rgba(0,55,138,0.15)_60%,transparent)] blur-2xl" />

      <div
        ref={frame}
        className="td-frame relative w-full max-w-[1000px] rounded-[22px] border border-white/10 p-1 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] md:rounded-[30px] md:p-1.5"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
      >
        <DriveApp
          className="rounded-[18px] md:rounded-[24px]"
          projectFiles={
            <div ref={slot} style={CARD_RATIO}>
              <motion.div style={{ opacity: landed }}>
                <FolderCard {...PROJECT_FILES} labelOpacity={swap} />
              </motion.div>
            </div>
          }
        />
      </div>
    </motion.div>
  );
}
