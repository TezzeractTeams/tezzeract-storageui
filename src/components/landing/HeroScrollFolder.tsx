"use client";

import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { FOLDER_FRONT_PATH } from "@/components/landing/folderShape";

// Same folder as FolderFileStack, split into its back panel and glass flap so
// file cards can be layered between them. Position, size and flap angle are
// driven by motion values instead of hover.
//
// `morph` (0 to 1) turns the hero's glass folder into ToteDrive's own folder card (AppFolderCard.tsx)
// as it lands in the product window. Both are glass, so the folder never changes character: the back
// grows from 130 to 140 tall, the front from 112 to 128 (it already has the card's shape, see
// folderShape.ts), the card's sheet of paper appears inside, and the colours ease to the app's.
// Every colour is mixed between the --hf-* theme variables (app-window.css), so it works in both the
// dark and the light theme. At morph = 1 the folder is the same picture as the tile it lands in.

/** The app card's back panel height in folder units (the folder is 180 wide; the card is 158 tall). */
export const CARD_HEIGHT_UNITS = 140;
/** The app card's front height, against the hero front's 112. */
const CARD_FRONT = 128;
/** The card's sheet of paper: inset from the sides, from 68 up to 154 above the card's bottom edge. */
const SHEET = { inset: 14, bottom: 68, height: 86 };

const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** A colour between two theme variables: all `from` at t = 0, all `to` at t = 1. */
const blend = (from: string, to: string, t: number) =>
  `color-mix(in srgb, var(${to}) ${(t * 100).toFixed(1)}%, var(${from}))`;

interface FolderPartProps {
  y: MotionValue<number>;
  scale: MotionValue<number>;
  /** Fades the folder out once it has landed in the product window. */
  opacity?: MotionValue<number>;
  /** 0 = hero glass folder, 1 = ToteDrive's folder card. */
  morph?: MotionValue<number>;
}

export function FolderBack({ y, scale, opacity, morph }: FolderPartProps) {
  const zero = useMotionValue(0);
  const m = morph ?? zero;
  const height = useTransform(() => mix(130, CARD_HEIGHT_UNITS, m.get()));
  const backgroundColor = useTransform(() => blend("--hf-back-from", "--hf-back-to", m.get()));
  const borderColor = useTransform(() => `rgb(var(--hf-border-rgb) / ${0.1 * (1 - m.get())})`);
  const boxShadow = useTransform(() => `0 0 40px rgba(255,255,255,${0.08 * (1 - m.get())})`);
  // The sheet appears over the second half of the morph, once the folder is nearly the card's size.
  const sheetOpacity = useTransform(() => Math.max(0, (m.get() - 0.4) / 0.6));

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-1/2 z-0 -ml-[90px] w-[180px] origin-bottom"
      style={{ y, scale, opacity }}
    >
      <motion.div
        className="absolute inset-x-0 bottom-0 rounded-2xl border"
        style={{ height, backgroundColor, borderColor, boxShadow }}
      />
      <motion.div
        className="absolute rounded-[12px] border border-black/20"
        style={{
          left: SHEET.inset,
          right: SHEET.inset,
          bottom: SHEET.bottom,
          height: SHEET.height,
          background: "var(--hf-sheet)",
          opacity: sheetOpacity,
        }}
      />
    </motion.div>
  );
}

export function FolderFlap({
  y,
  scale,
  rotateX,
  opacity,
  morph,
}: FolderPartProps & { rotateX: MotionValue<number> }) {
  const zero = useMotionValue(0);
  const m = morph ?? zero;
  // The card's front is taller (128 against 112), so the flap stretches down from its bottom edge.
  const scaleY = useTransform(() => mix(1, CARD_FRONT / 112, m.get()));
  const backgroundColor = useTransform(() => blend("--hf-flap-from", "--hf-flap-to", m.get()));
  const backdropFilter = useTransform(() => {
    const t = m.get();
    return `blur(${5 * (1 - t)}px) brightness(calc(var(--hf-bright) + (1 - var(--hf-bright)) * ${t}))`;
  });
  // Inside the glass: the card's opaque base and the frosted edge of its sheet fade in with the morph.
  const baseOpacity = useTransform(() => m.get());
  const frostOpacity = useTransform(() => m.get() * 0.9);

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-1/2 z-20 -ml-[90px] h-[112px] w-[180px] origin-bottom"
      style={{
        y,
        scale,
        scaleY,
        rotateX,
        opacity,
        backgroundColor,
        backdropFilter,
        WebkitBackdropFilter: backdropFilter,
        transformPerspective: 900,
        clipPath: `path("${FOLDER_FRONT_PATH}")`,
      }}
    >
      <motion.div className="absolute inset-0" style={{ background: "var(--hf-base)", opacity: baseOpacity, zIndex: -1 }} />
      <motion.div
        className="absolute"
        style={{
          left: SHEET.inset,
          right: SHEET.inset,
          top: 0,
          height: 72 * (112 / CARD_FRONT),
          background: "var(--hf-frost)",
          filter: "blur(22px)",
          borderRadius: "0 0 12px 12px",
          opacity: frostOpacity,
        }}
      />
      {/* The clip removes CSS borders, so the glass edge is drawn along the same path. */}
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox="0 0 180 112" fill="none">
        <path className="tz-folder-edge" d={FOLDER_FRONT_PATH} stroke="rgba(255,255,255,0.22)" strokeWidth={1.5} />
      </svg>
    </motion.div>
  );
}
