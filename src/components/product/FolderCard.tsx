"use client";

// Rebuilt from ToteDrive (tote-drive/components/ui/folder-card.tsx).

import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const COVER = [
  "radial-gradient(70% 80% at 80% 110%, rgba(0,169,238,0.45) 0%, rgba(0,169,238,0) 68%)",
  "radial-gradient(90% 70% at 15% 120%, rgba(0,55,138,0.4) 0%, rgba(0,55,138,0) 62%)",
  "linear-gradient(155deg, #00378a 0%, #005aad 42%, #0088cc 72%, #00a9ee 100%)",
].join(",");

const FOLDER_PATH =
  "M-2,151 a16,16 0 0 1 16,-16 h247 c26.6,0 59.3,59 76,59 h149 a32,32 0 0 1 32,32 v368 " +
  "a32,32 0 0 1 -32,32 h-456 a32,32 0 0 1 -32,-32 Z";

const SPRING = { type: "spring", stiffness: 260, damping: 26, mass: 0.9 } as const;

export default function FolderCard({
  title,
  count,
  meta,
}: {
  title: string;
  count: number;
  meta: string;
}) {
  const id = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const lifted = hovered && !reduceMotion;

  return (
    <motion.div
      animate={{ y: lifted ? -8 : 0 }}
      transition={SPRING}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="w-full select-none [container-type:inline-size]"
    >
      <div className="relative box-border aspect-[544/522] w-full rounded-[8.46cqw] bg-white p-[2.57cqw] shadow-[0_3cqw_10cqw_-3cqw_rgba(0,55,138,0.22),0_2cqw_5cqw_-1cqw_rgba(0,0,0,0.1)]">
        <div className="relative h-full w-full overflow-hidden rounded-[5.88cqw] bg-white">
          <motion.div
            animate={{ scale: lifted ? 1.07 : 1 }}
            transition={SPRING}
            className="absolute inset-x-px top-0 h-[54%] origin-bottom"
            style={{ background: COVER }}
          />
          <motion.div
            animate={{ y: lifted ? "8%" : "0%" }}
            transition={SPRING}
            className="absolute -inset-x-px inset-y-0"
          >
            <svg aria-hidden viewBox="0 0 516 494" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#ffffff" />
                </linearGradient>
              </defs>
              <path d={FOLDER_PATH} fill={`url(#${id})`} />
            </svg>
            <div className="absolute left-[4.78cqw] top-[29cqw] w-[44cqw] leading-none">
              <h3 className="m-0 line-clamp-2 text-[4.65cqw] font-semibold leading-[1.28] text-[#111827]">{title}</h3>
              <p className="mt-[1.8cqw] truncate text-[3.4cqw] text-[#6b7280]">Folder</p>
            </div>
          </motion.div>
          <div className="absolute inset-x-[4.78cqw] bottom-[4.3cqw] z-10 flex items-baseline justify-between gap-[2cqw] leading-none text-[#111827]">
            <p className="m-0">
              <span className="text-[9.2cqw] font-semibold">{count}</span>
              <span className="ml-[1.6cqw] text-[4.2cqw] text-[#6b7280]">Items</span>
            </p>
            <p className="m-0 truncate text-[4.2cqw] font-semibold">{meta}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
