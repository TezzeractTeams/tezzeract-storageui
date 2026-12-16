"use client";

import { useEffect, useRef, useState } from "react";

// Custom "magnetic circle" cursor in brand colours, after Codrops' Custom Cursors demo 4
// (tympanus.net/Tutorials/CustomCursors/index4.html): a small dot sits on the pointer and a thin
// ring trails it. Over a small link or button the ring snaps to its centre, grows to a fixed
// 75px circle and its edge starts to wobble. Only used with a real
// mouse and when motion is allowed; otherwise the normal cursor stays.

const INTERACTIVE = "a[href], button, [role='button'], label, summary";
/** Inside these the native cursor is shown instead (typing, choosing). */
const NATIVE = "input:not([type='range']):not([type='radio']), textarea, select";

const REST_RADIUS = 15;
const SNAP_RADIUS = 37.5; // the demo's stuck size: one 75px circle, whatever the target's size
const WIDE_RADIUS = 24; // over big targets (FAQ rows, cards), where snapping would look odd
const SNAP_MAX = { width: 220, height: 80 };
const POINTS = 8;
const WOBBLE = 4; // px of edge noise while snapped
const SIZE = 280; // box the ring is drawn in
const HALF = SIZE / 2;

/** Closed smooth path through points around the centre (Catmull-Rom converted to Bezier). */
function blobPath(radius: number, wobble: number, time: number) {
  const pts = Array.from({ length: POINTS }, (_, i) => {
    const angle = (i / POINTS) * Math.PI * 2;
    // Two out-of-step waves per point read as soft, irregular noise.
    const noise = Math.sin(time * 2.3 + i * 2.1) * 0.6 + Math.sin(time * 3.7 + i * 4.3) * 0.4;
    const r = radius + noise * wobble;
    return [HALF + Math.cos(angle) * r, HALF + Math.sin(angle) * r];
  });
  const at = (i: number) => pts[(i + POINTS) % POINTS];
  // Handle length that makes 8 points trace a true circle when there is no wobble.
  const k = (4 / 3) * Math.tan(Math.PI / (2 * POINTS)) / (2 * Math.sin((2 * Math.PI) / POINTS));

  let d = `M ${at(0)[0]} ${at(0)[1]}`;
  for (let i = 0; i < POINTS; i++) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    d += ` C ${p1[0] + (p2[0] - p0[0]) * k} ${p1[1] + (p2[1] - p0[1]) * k},`;
    d += ` ${p2[0] - (p3[0] - p1[0]) * k} ${p2[1] - (p3[1] - p1[1]) * k}, ${p2[0]} ${p2[1]}`;
  }
  return `${d} Z`;
}

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);
    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const path = pathRef.current;
    if (!dot || !ring || !path) return;

    const mouse = { x: -SIZE, y: -SIZE };
    const pos = { x: -SIZE, y: -SIZE };
    let radius = REST_RADIUS;
    let wobble = 0;
    let seen = false;
    let inside = false;
    let frame = 0;
    let last = performance.now();

    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      if (!seen) {
        seen = true;
        pos.x = mouse.x;
        pos.y = mouse.y;
        document.documentElement.classList.add("tz-cursor-on");
      }
      inside = true;
    };
    const onLeave = () => {
      inside = false;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      // Same feel at any frame rate: covers 20% of the remaining distance every 60th of a second.
      const ease = 1 - Math.pow(0.8, dt / (1000 / 60));

      // Looked up every frame so it stays right while the page scrolls under a still mouse.
      const under = seen && inside ? document.elementFromPoint(mouse.x, mouse.y) : null;
      const native = under?.closest(NATIVE);
      const target = under?.closest(INTERACTIVE) ?? null;

      let goalX = mouse.x;
      let goalY = mouse.y;
      let goalRadius = REST_RADIUS;
      let snapped = false;

      if (target) {
        const rect = target.getBoundingClientRect();
        if (rect.width <= SNAP_MAX.width && rect.height <= SNAP_MAX.height) {
          snapped = true;
          goalX = rect.left + rect.width / 2;
          goalY = rect.top + rect.height / 2;
          goalRadius = SNAP_RADIUS;
        } else {
          goalRadius = WIDE_RADIUS;
        }
      }

      pos.x += (goalX - pos.x) * ease;
      pos.y += (goalY - pos.y) * ease;
      radius += (goalRadius - radius) * ease;
      wobble += ((snapped ? WOBBLE : 0) - wobble) * ease;

      const visible = seen && inside && !native ? "1" : "0";
      dot.style.opacity = visible;
      ring.style.opacity = visible;
      dot.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0)`;
      ring.style.transform = `translate3d(${pos.x - HALF}px, ${pos.y - HALF}px, 0)`;
      path.setAttribute("d", blobPath(radius, wobble, now / 1000));
      ring.dataset.snapped = String(snapped);

      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.classList.remove("tz-cursor-on");
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden className="pointer-events-none">
      <svg ref={ringRef} width={SIZE} height={SIZE} className="tz-cursor-ring">
        <defs>
          <linearGradient id="tz-cursor-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1A5AFF" />
            <stop offset="0.5" stopColor="#00A9EE" />
            <stop offset="1" stopColor="#B6E6FA" />
          </linearGradient>
        </defs>
        <path ref={pathRef} stroke="url(#tz-cursor-stroke)" strokeWidth={1.5} />
      </svg>
      <div ref={dotRef} className="tz-cursor-dot" />
    </div>
  );
}
