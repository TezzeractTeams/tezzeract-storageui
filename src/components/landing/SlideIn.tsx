"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Glides its child in from the side once the row is about 30% of the way up the screen,
 *  and only the first time. Without motion (reduced-motion setting) it is simply shown. */
export default function SlideIn({
  from,
  className,
  children,
}: {
  from: "left" | "right";
  className?: string;
  children: ReactNode;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, x: from === "left" ? -140 : 140 }}
      whileInView={{ opacity: 1, x: 0 }}
      // The bottom 30% of the screen doesn't count, so the slide starts as the row reaches 70% from the top.
      viewport={{ once: true, margin: "0px 0px -30% 0px" }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
