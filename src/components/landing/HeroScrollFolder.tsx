"use client";

import { motion, useMotionValue, useTransform, type MotionValue } from "motion/react";
import { FOLDER_FRONT_PATH } from "@/components/landing/folderShape";

// Same folder as FolderFileStack, split into its back panel and glass flap so
// file cards can be layered between them. Position, size and flap angle are
// driven by motion values instead of hover.
//
// `morph` (0 to 1) turns the dark glass folder into ToteDrive's own folder card (FolderCard.tsx)
// as it lands in the product window: the back grows to the card's proportions and turns white,
// a blue cover rises behind the front, and the glass front turns solid white. The front already
// has the card's shape (see folderShape.ts), so only its size, colour and blur change.

/** Product folder card, in folder units (the folder is 180 wide): its height and inner padding. */
export const CARD_HEIGHT_UNITS = (180 * 522) / 544;
const PAD = 180 * 0.0257;
const INNER = CARD_HEIGHT_UNITS - 2 * PAD;

/** The product card's blue cover, as in FolderCard.tsx. */
const COVER = [
  "radial-gradient(70% 80% at 80% 110%, rgba(0,169,238,0.45) 0%, rgba(0,169,238,0) 68%)",
  "radial-gradient(90% 70% at 15% 120%, rgba(0,55,138,0.4) 0%, rgba(0,55,138,0) 62%)",
  "linear-gradient(155deg, #00378a 0%, #005aad 42%, #0088cc 72%, #00a9ee 100%)",
].join(",");

const mix = (a: number, b: number, t: number) => a + (b - a) * t;

interface FolderPartProps {
  y: MotionValue<number>;
  scale: MotionValue<number>;
  /** Fades the folder out once it has landed in the product window. */
  opacity?: MotionValue<number>;
  /** 0 = dark glass folder, 1 = ToteDrive's folder card. */
  morph?: MotionValue<number>;
}

export function FolderBack({ y, scale, opacity, morph }: FolderPartProps) {
  const zero = useMotionValue(0);
  const m = morph ?? zero;
  const height = useTransform(() => mix(130, CARD_HEIGHT_UNITS, m.get()));
  const backgroundColor = useTransform(() => {
    const t = m.get();
    const c = Math.round(mix(23, 255, t));
    return `rgba(${c},${c},${c},${mix(0.8, 1, t)})`;
  });
  const borderColor = useTransform(() => `rgba(255,255,255,${0.1 * (1 - m.get())})`);
  const boxShadow = useTransform(() => {
    const t = m.get();
    return `0 0 40px rgba(255,255,255,${0.08 * (1 - t)}), 0 12px 30px -10px rgba(0,55,138,${0.25 * t})`;
  });

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-1/2 z-0 -ml-[90px] w-[180px] origin-bottom overflow-hidden rounded-2xl border"
      style={{ y, scale, opacity, height, backgroundColor, borderColor, boxShadow }}
    >
      {/* The card's blue cover: the top 54% of its inner area, showing above the front's tab. */}
      <motion.div
        className="absolute rounded-t-[10.6px]"
        style={{ left: PAD, right: PAD, top: PAD, height: 0.54 * INNER, background: COVER, opacity: m }}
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
  // Sized to the card's front: inset by its padding, and starting 27% down its inner area.
  const scaleX = useTransform(() => mix(1, (180 - 2 * PAD) / 180, m.get()));
  const scaleY = useTransform(() => mix(1, (INNER * 0.727) / 112, m.get()));
  const backgroundColor = useTransform(() => {
    const t = m.get();
    const c = Math.round(mix(64, 255, t));
    return `rgba(${c},${c},${c},${mix(0.45, 1, t)})`;
  });
  const backdropFilter = useTransform(() => {
    const t = m.get();
    return `blur(${5 * (1 - t)}px) brightness(${mix(0.6, 1, t)})`;
  });
  const edge = useTransform(() => 1 - m.get());

  return (
    <motion.div
      aria-hidden
      className="absolute bottom-0 left-1/2 z-20 -ml-[90px] h-[112px] w-[180px] origin-bottom"
      style={{
        y,
        scale,
        scaleX,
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
      {/* The clip removes CSS borders, so the glass edge is drawn along the same path. */}
      <motion.svg className="absolute inset-0 h-full w-full" viewBox="0 0 180 112" fill="none" style={{ opacity: edge }}>
        <path className="tz-folder-edge" d={FOLDER_FRONT_PATH} stroke="rgba(255,255,255,0.22)" strokeWidth={1.5} />
      </motion.svg>
    </motion.div>
  );
}
