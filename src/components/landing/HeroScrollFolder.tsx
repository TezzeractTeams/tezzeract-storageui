"use client";

import { motion, useMotionTemplate, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { FC, frontPath } from "@/components/product/FolderCard";
import { CARD_FIT, CARD_HEIGHT, CARD_REST, CARD_WIDTH, FOLDER_HEIGHT, lerp } from "@/components/landing/heroSceneMath";

// Same folder as FolderFileStack, split into its back panel and glass flap so
// file cards can be layered between them. Position, size and flap angle are
// driven by motion values instead of hover.
//
// `morph` (0 to 1) turns it into ToteDrive's own folder card (product/FolderCard.tsx) as it lands in
// the product window. Both are the same glass folder, so it only stretches to the card's proportions
// while the app's colours fade in over the glass, and the file cards become the card's blank sheet.

/** Product folder card, in folder units (the folder is 180 wide). */
export const CARD_HEIGHT_UNITS = FC.H;
const FLAP_HEIGHT = 112;

interface FolderPartProps {
  x?: MotionValue<number>;
  y: MotionValue<number>;
  scale: MotionValue<number>;
  /** Fades the folder out once it has landed in the product window. */
  opacity?: MotionValue<number>;
  /** 0 = the hero's folder, 1 = ToteDrive's folder card. */
  morph?: MotionValue<number>;
}

export function FolderBack({ x, y, scale, opacity, morph }: FolderPartProps) {
  const zero = useMotionValue(0);
  const m = morph ?? zero;
  const height = useTransform(() => lerp(FOLDER_HEIGHT, FC.BACK_H, m.get()));

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-1/2 z-0 -ml-[90px] w-[180px] origin-bottom rounded-2xl border border-white/10 bg-neutral-900/80 shadow-[0_0_40px_rgba(255,255,255,0.08)]"
      style={{ x, y, scale, opacity, height }}
    >
      <motion.div className="td-fc-back absolute -inset-px rounded-2xl" style={{ opacity: m }} />
    </motion.div>
  );
}

/** The card's blank sheet: it fades in exactly over the stored file cards, then grows to its own size. */
export function FolderSheet({
  x,
  y,
  scale,
  opacity,
  morph,
}: FolderPartProps & { opacity: MotionValue<number>; morph: MotionValue<number> }) {
  const cardW = CARD_WIDTH * CARD_FIT;
  const width = useTransform(() => lerp(cardW, FC.W - 2 * FC.SHEET.inset, morph.get()));
  const height = useTransform(() => lerp(CARD_HEIGHT * CARD_FIT, FC.SHEET.height, morph.get()));
  const left = useTransform(() => (FC.W - width.get()) / 2);
  const bottom = useTransform(() => lerp(CARD_REST, FC.H - FC.SHEET.top - FC.SHEET.height, morph.get()));

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-1/2 z-10 -ml-[90px] h-[158px] w-[180px] origin-bottom"
      style={{ x, y, scale, opacity }}
    >
      <motion.div className="td-fc-sheet absolute rounded-xl" style={{ width, height, left, bottom }} />
    </motion.div>
  );
}

export function FolderFlap({
  x,
  y,
  scale,
  rotateX,
  opacity,
  morph,
}: FolderPartProps & { rotateX: MotionValue<number> }) {
  const zero = useMotionValue(0);
  const m = morph ?? zero;
  const height = useTransform(() => lerp(FLAP_HEIGHT, FC.FRONT_H, m.get()));
  // The outline is redrawn at each height, so the tab and corners never stretch.
  const path = useTransform(() => frontPath(height.get()));
  const clipPath = useMotionTemplate`path("${path}")`;

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-1/2 z-20 -ml-[90px] w-[180px] origin-bottom bg-neutral-700/45 backdrop-blur-[5px] backdrop-brightness-[0.6]"
      style={{ x, y, scale, rotateX, opacity, height, transformPerspective: 900, clipPath }}
    >
      <motion.div className="absolute inset-0" style={{ opacity: m }}>
        <div className="td-fc-base absolute inset-0" />
        <div
          className="td-fc-frost absolute top-0 rounded-b-xl blur-[25px]"
          style={{ left: FC.SHEET.inset, right: FC.SHEET.inset, height: FC.FROST_H }}
        />
      </motion.div>
      {/* The clip removes CSS borders, so the glass edge is drawn along the same path. */}
      <svg className="absolute left-0 top-0 overflow-visible" width={180} height={FC.FRONT_H} fill="none">
        <motion.path className="tz-folder-edge" d={path} stroke="rgba(255,255,255,0.22)" strokeWidth={1.5} />
      </svg>
    </motion.div>
  );
}
