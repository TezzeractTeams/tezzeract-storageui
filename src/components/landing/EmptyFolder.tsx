"use client";

import { motion, useReducedMotion } from "motion/react";
import { FOLDER_FRONT_PATH } from "@/components/landing/folderShape";

// The ToteDrive folder, empty, with "404" on its front. Floats gently unless reduced motion is on.

export default function EmptyFolder() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      aria-hidden
      animate={reduce ? undefined : { y: [0, -10, 0], rotate: [0, -1.2, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      className="relative mx-auto w-[240px] sm:w-[300px]"
    >
      <div className="absolute inset-x-[10%] top-[30%] bottom-0 rounded-full bg-[radial-gradient(ellipse,#1A5AFF_0%,#00378A_45%,transparent_72%)] opacity-50 blur-3xl" />
      <svg viewBox="0 0 180 132" className="relative w-full" fill="none">
        <defs>
          <linearGradient id="nf-back" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#00378A" stopOpacity="0.55" />
            <stop offset="1" stopColor="#0b1220" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="nf-front" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.04" />
          </linearGradient>
          <linearGradient id="nf-text" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#B6E6FA" stopOpacity="0.7" />
          </linearGradient>
        </defs>
        {/* Back of the folder, peeking out above the front. Nothing inside. */}
        <rect x="6" y="0" width="168" height="120" rx="14" fill="url(#nf-back)" stroke="rgba(255,255,255,0.12)" />
        <g transform="translate(0 20)">
          <path d={FOLDER_FRONT_PATH} fill="url(#nf-front)" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <text
            x="90"
            y="80"
            textAnchor="middle"
            fill="url(#nf-text)"
            fontSize="38"
            fontWeight="300"
            letterSpacing="-1"
            style={{ fontFamily: "inherit" }}
          >
            404
          </text>
        </g>
      </svg>
    </motion.div>
  );
}
