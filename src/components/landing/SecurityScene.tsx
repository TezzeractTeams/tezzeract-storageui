"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import {
  secureCircle,
  secureCircleGeometry,
  secureRing,
  secureShieldFill,
  secureShieldGrow,
  secureShieldOutline,
} from "@/components/landing/heroSceneMath";

// "Built-in security" scene: the folder shrinks inside a blue glass circle while
// a white ring draws around it, then a shield forms over the folder. Rendered
// inside the hero's pinned stage (see HeroNew), in two layers: a backdrop under
// the folder and a front layer over it.

interface SceneProps {
  /** Security-scene progress, 0 to 1. */
  secureP: MotionValue<number>;
  stageW: MotionValue<number>;
  stageH: MotionValue<number>;
}

const LAYER = "pointer-events-none absolute inset-0 h-full w-full overflow-visible";

function useCircle({ stageW, stageH }: Pick<SceneProps, "stageW" | "stageH">) {
  const geometry = () => secureCircleGeometry(stageW.get(), stageH.get());
  return {
    cx: useTransform(() => geometry().cx),
    cy: useTransform(() => geometry().cy),
    r: useTransform(() => geometry().r),
  };
}

/** The blue circle behind the folder. */
export function SecurityBackdrop({ secureP, stageW, stageH }: SceneProps) {
  const { cx, cy, r } = useCircle({ stageW, stageH });
  const opacity = useTransform(() => secureCircle(secureP.get()));

  return (
    <svg aria-hidden className={LAYER}>
      <defs>
        {/* Brand gradient, #00378A to #00A9EE at 60 degrees, kept deep so the scene stays calm. */}
        <linearGradient id="tz-secure-disc" x1="0.067" y1="0.75" x2="0.933" y2="0.25">
          <stop offset="0" stopColor="#00378A" stopOpacity="0.85" />
          <stop offset="1" stopColor="#00A9EE" stopOpacity="0.55" />
        </linearGradient>
      </defs>
      <motion.circle cx={cx} cy={cy} r={r} fill="url(#tz-secure-disc)" style={{ opacity }} />
    </svg>
  );
}

/** Blue tint, the ring and the shield render, all drawn over the folder. */
export function SecurityFront({ secureP, stageW, stageH }: SceneProps) {
  const { cx, cy, r } = useCircle({ stageW, stageH });
  const geometry = () => secureCircleGeometry(stageW.get(), stageH.get());

  const tintOpacity = useTransform(() => 0.32 * secureCircle(secureP.get()));

  // Full circle as a path that starts at the top and runs clockwise, so the ring can be
  // trimmed from either end: it draws in clockwise, then erases clockwise from the top.
  const ringPath = useTransform(() => {
    const g = geometry();
    return `M ${g.cx} ${g.cy - g.r} A ${g.r} ${g.r} 0 1 1 ${g.cx - 0.01} ${g.cy - g.r}`;
  });
  const ringDash = useTransform(() => {
    const { start, end } = secureRing(secureP.get());
    return `0 ${start} ${Math.max(0, end - start)} 1`;
  });
  const ringOpacity = useTransform(() => {
    const { start, end } = secureRing(secureP.get());
    return end - start > 0.002 ? 1 : 0;
  });

  // The shield render: a square image with the shield centred in it, blended with Hard Light so
  // the folder shows through it at full opacity. It is a faint ghost while the ring draws, fully
  // there once the ring has closed, and a ghost again as the scene unwinds.
  const shieldImageOpacity = useTransform(() =>
    Math.max(0.12 * secureShieldOutline(secureP.get()), secureShieldFill(secureP.get())),
  );
  const shieldBox = () => {
    const g = geometry();
    return g.r * 1.54; // the shield is 74% of the image width, so about 0.57 of the circle diameter
  };
  // Scale (from the Figma frames): the ghost shield is about 54% of the full shield (114 px
  // against 210 px wide in a 370 px circle). It grows from the moment its opacity starts rising
  // and shrinks back, finishing exactly when its opacity reaches zero.
  const GHOST_SCALE = 0.54;
  const shieldScale = useTransform(
    () => GHOST_SCALE + (1 - GHOST_SCALE) * secureShieldGrow(secureP.get()),
  );
  const shieldLeft = useTransform(() => geometry().cx - shieldBox() / 2);
  const shieldTop = useTransform(() => geometry().cy - shieldBox() / 2);
  const shieldSize = useTransform(shieldBox);

  return (
    <>
    <svg aria-hidden className={`${LAYER} z-[23]`}>
      <motion.circle cx={cx} cy={cy} r={r} fill="#00378A" style={{ opacity: tintOpacity }} />

      <motion.path
        d={ringPath}
        pathLength={1}
        fill="none"
        stroke="#ffffff"
        strokeWidth={2}
        strokeLinecap="round"
        style={{ strokeDasharray: ringDash, opacity: ringOpacity }}
      />

    </svg>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <motion.img
      aria-hidden
      alt=""
      src="/images/security/shield.webp"
      className="pointer-events-none absolute z-[24] max-w-none mix-blend-hard-light"
      style={{
        left: shieldLeft,
        top: shieldTop,
        width: shieldSize,
        height: shieldSize,
        opacity: shieldImageOpacity,
        scale: shieldScale,
      }}
    />
    </>
  );
}
