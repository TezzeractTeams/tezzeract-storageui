"use client";

// Rebuilt from ToteDrive (tote-drive/components/ui/folder-card.tsx): a glass folder with a sheet of
// paper inside and a frosted front flap, which carries the name, item count and size.

import { useId, useState } from "react";
import { motion, useReducedMotion, type MotionValue } from "motion/react";
import "@/components/product/product.css";

/** Geometry in folder units (the folder is 180 wide). The hero's folder morphs into these sizes. */
export const FC = {
  W: 180,
  H: 158,
  BACK_H: 140,
  FRONT_H: 128,
  SHEET: { top: 4, inset: 14, height: 86, radius: 12 },
  FROST_H: 72,
} as const;

/** The folder's front at a given height: tab on the left, S-curve down to the right. */
export const frontPath = (h: number) =>
  "M0 12 A12 12 0 0 1 12 0 H91 C100.5 0 108 20 117.5 20 H166 A14 14 0 0 1 180 34 " +
  `V${h - 16} A16 16 0 0 1 164 ${h} H16 A16 16 0 0 1 0 ${h - 16} Z`;

const FRONT_PATH = frontPath(FC.FRONT_H);
const SPRING = { type: "spring", stiffness: 260, damping: 26, mass: 0.9 } as const;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;
const SHEET_X = { left: pct(FC.SHEET.inset, FC.W), right: pct(FC.SHEET.inset, FC.W) };

export default function FolderCard({
  title,
  count,
  meta,
  labelOpacity,
}: {
  title: string;
  count: number;
  meta: string;
  /** Fades the name, count and size in on their own (the hero's landing). */
  labelOpacity?: MotionValue<number>;
}) {
  const id = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full select-none [container-type:inline-size]"
    >
      <div
        className="relative w-full transition-[filter] duration-200"
        style={{
          aspectRatio: `${FC.W} / ${FC.H}`,
          perspective: "800cqw",
          filter: hovered ? "drop-shadow(0 1.6cqw 1.6cqw var(--td-shadow))" : undefined,
        }}
      >
        <svg aria-hidden width="0" height="0" className="absolute">
          <defs>
            <clipPath id={id} clipPathUnits="objectBoundingBox">
              <path d={FRONT_PATH} transform={`scale(${1 / FC.W} ${1 / FC.FRONT_H})`} />
            </clipPath>
          </defs>
        </svg>

        <div
          className="td-fc-back absolute inset-x-0 bottom-0 rounded-[8.9cqw]"
          style={{ height: pct(FC.BACK_H, FC.H) }}
        />
        <div
          className="td-fc-sheet absolute rounded-[6.7cqw]"
          style={{ ...SHEET_X, top: pct(FC.SHEET.top, FC.H), height: pct(FC.SHEET.height, FC.H) }}
        />

        {/* Front flap: on hover it folds toward you, opening the folder. */}
        <motion.div
          animate={{ rotateX: hovered && !reduceMotion ? -16 : 0 }}
          initial={false}
          transition={SPRING}
          className="absolute inset-x-0 bottom-0 origin-bottom"
          style={{ height: pct(FC.FRONT_H, FC.H), clipPath: `url(#${id})` }}
        >
          <div className="td-fc-tint absolute inset-0" />
          <div className="td-fc-base absolute inset-0" />
          <div
            className="td-fc-frost absolute top-0 rounded-b-[6.7cqw] blur-[22px]"
            style={{ ...SHEET_X, height: pct(FC.FROST_H, FC.FRONT_H) }}
          />
          <svg
            aria-hidden
            className="absolute inset-0 h-full w-full"
            viewBox={`0 0 ${FC.W} ${FC.FRONT_H}`}
            preserveAspectRatio="none"
            fill="none"
          >
            <path className="td-fc-edge" d={FRONT_PATH} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
          </svg>
          <motion.div
            style={{ opacity: labelOpacity }}
            className="absolute inset-x-[5.4cqw] bottom-[5.4cqw] flex min-w-0 items-end justify-between gap-[3cqw] text-[var(--td-text)]"
          >
            <p className="m-0 line-clamp-2 min-w-0 flex-1 text-[max(10px,6cqw)] leading-[1.25]">{title}</p>
            <div className="flex shrink-0 flex-col items-end gap-[1.2cqw] text-[max(9px,4.6cqw)] leading-none">
              <p className="m-0 text-[var(--td-text-2)]">
                <span className="text-[var(--td-text)]">{count}</span> Items
              </p>
              <p className="m-0 whitespace-nowrap">{meta}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
