"use client";

// ToteDrive's folder card as it is in the app (app/components/ui/folder-card.tsx): a glass folder
// with a sheet of paper inside and the title, item count and size on the front flap. Hovering folds
// the flap open. Colours come from app-window.css, so it follows the site's dark / light theme.
// Geometry is in the app's folder units: 180 wide, 158 tall, back panel 140, front 128.

import { useId } from "react";
import { motion, useReducedMotion } from "motion/react";

const W = 180;
const H = 158;
const BACK_H = 140;
const FRONT_H = 128;
const SHEET_TOP = 4;
const SHEET_H = 86;
const SHEET_INSET = 14;

export const APP_FOLDER = { W, H, BACK_H, FRONT_H, SHEET_TOP, SHEET_H, SHEET_INSET };

/** The folder front: tab on the left, S-curve down to the right (the app's FRONT_PATH). */
export const APP_FRONT_PATH =
  "M0 12 A12 12 0 0 1 12 0 H91 C100.5 0 108 20 117.5 20 H166 A14 14 0 0 1 180 34 " +
  `V${FRONT_H - 16} A16 16 0 0 1 164 ${FRONT_H} H16 A16 16 0 0 1 0 ${FRONT_H - 16} Z`;

const SPRING = { type: "spring", stiffness: 260, damping: 26, mass: 0.9 } as const;
const pct = (n: number, of: number) => `${(n / of) * 100}%`;

export default function AppFolderCard({
  title,
  count,
  meta,
  hover = false,
}: {
  title: string;
  count: number;
  meta: string;
  /** Hold the flap open, as when the folder is hovered. */
  hover?: boolean;
}) {
  const clipId = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full select-none [container-type:inline-size]">
      <div className="relative w-full" style={{ aspectRatio: `${W} / ${H}`, perspective: "800cqw" }}>
        <svg aria-hidden width="0" height="0" className="absolute">
          <defs>
            <clipPath id={clipId} clipPathUnits="objectBoundingBox">
              <path d={APP_FRONT_PATH} transform={`scale(${1 / W} ${1 / FRONT_H})`} />
            </clipPath>
          </defs>
        </svg>

        <div
          aria-hidden
          className="tz-fc-back absolute inset-x-0 rounded-[8.9cqw]"
          style={{ bottom: 0, height: pct(BACK_H, H) }}
        />
        <div
          aria-hidden
          className="tz-fc-sheet absolute overflow-hidden rounded-[6.7cqw]"
          style={{
            left: pct(SHEET_INSET, W),
            width: pct(W - SHEET_INSET * 2, W),
            top: pct(SHEET_TOP, H),
            height: pct(SHEET_H, H),
          }}
        />

        <motion.div
          initial={false}
          animate={{ rotateX: hover && !reduceMotion ? -16 : 0 }}
          transition={SPRING}
          className="tz-fc-front absolute inset-x-0 bottom-0 origin-bottom"
          style={{ height: pct(FRONT_H, H), clipPath: `url(#${clipId})` }}
        >
          <div
            aria-hidden
            className="tz-fc-base absolute inset-x-0"
            style={{ top: pct(-(H - FRONT_H - (H - BACK_H)), FRONT_H), height: pct(BACK_H, FRONT_H) }}
          />
          <div
            aria-hidden
            className="tz-fc-frost absolute"
            style={{ left: pct(SHEET_INSET, W), width: pct(W - SHEET_INSET * 2, W), top: 0, height: pct(72, FRONT_H) }}
          />
          <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${FRONT_H}`} preserveAspectRatio="none" fill="none">
            <path className="tz-fc-edge" d={APP_FRONT_PATH} strokeWidth={1.5} vectorEffect="non-scaling-stroke" />
          </svg>

          <div className="absolute inset-x-[5.4cqw] bottom-[5.4cqw] flex min-w-0 items-end justify-between gap-[3cqw]">
            <h3
              className="m-0 min-w-0 flex-1 line-clamp-2 text-[max(8px,6cqw)] font-semibold leading-[1.25] tracking-[0.005em]"
              style={{ color: "var(--tz-text)" }}
            >
              {title}
            </h3>
            <div className="flex shrink-0 flex-col items-end gap-[1.2cqw] text-[max(7px,4.6cqw)] leading-none" style={{ color: "var(--tz-text)" }}>
              <p className="m-0" style={{ color: "var(--tz-text-secondary)" }}>
                <span style={{ color: "var(--tz-text)" }}>{count}</span> Items
              </p>
              <p className="m-0 whitespace-nowrap">{meta}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
