"use client";

import type { ReactNode } from "react";

/**
 * A card with the Tezzeract cube pattern hidden in its background. Hovering reveals the part
 * of the pattern around the cursor, and the reveal follows it. Touch screens, which cannot
 * hover, get a faint reveal in the middle.
 */
export default function PatternCard({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`group relative overflow-hidden ${className}`}
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
        e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
      }}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[url(/images/pattern/logo-cubes.webp)] bg-center bg-no-repeat opacity-0 transition-opacity duration-500 [background-size:auto_max(125%,440px)] [mask-image:radial-gradient(340px_circle_at_var(--x,50%)_var(--y,50%),black_0%,rgba(0,0,0,0.5)_45%,transparent_100%)] group-hover:opacity-100 [@media(hover:none)]:opacity-25"
      />
      <div className="relative">{children}</div>
    </div>
  );
}
