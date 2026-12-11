"use client";

import { useRef, type PointerEvent } from "react";
import Image from "next/image";
import { initials } from "@/lib/team";

interface Client {
  name: string;
  logo?: string;
}

// Speeds and start offsets per row, so the rows drift past each other rather than in step.
// Speed is per pill, so a longer row doesn't move faster.
const ROW_MOTION = [
  { secondsPerPill: 11, delay: "0s" },
  { secondsPerPill: 13, delay: "-30s" },
  { secondsPerPill: 10, delay: "-12s" },
  { secondsPerPill: 12, delay: "-45s" },
];

// Half a row must be wider than the section, or a gap shows before the loop comes round. Ten pills
// are enough at the section's widest, so short lists are repeated until they reach that.
const MIN_PILLS = 10;

// How far from the pointer, in pixels, pills still light up.
const GLOW_RADIUS = 220;

function Pill({ client, repeat }: { client: Client; repeat: boolean }) {
  return (
    <li aria-hidden={repeat || undefined} className="tz-pill relative flex shrink-0 items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-5">
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[linear-gradient(135deg,#00378A_0%,#00A9EE_100%)] text-xs font-medium">
        {client.logo ? (
          <Image src={client.logo} alt="" fill sizes="36px" className="object-cover" />
        ) : (
          // Inside the gradient so the light theme keeps it white.
          <span className="text-white">{initials(client.name)}</span>
        )}
      </span>
      <span className="whitespace-nowrap text-base font-light text-white/85">{client.name}</span>
    </li>
  );
}

/** Client names on rounded pills, in rows that slide sideways at different speeds. Pauses on
 *  hover, lights up the pills in a circle around the pointer, and stands still for people who
 *  prefer reduced motion. */
export default function ClientPills({ clients, rows = 4 }: { clients: Client[]; rows?: number }) {
  const rowLists = Array.from({ length: rows }, (_, r) => clients.filter((_, i) => i % rows === r)).filter(
    (list) => list.length > 0,
  );

  const area = useRef<HTMLDivElement>(null);

  // Each pill's strength is set from the distance between the pointer and its nearest edge, so the
  // one under the pointer is brightest and its neighbours fade out towards the edge of the circle.
  const glow = (e: PointerEvent) => {
    area.current?.querySelectorAll<HTMLElement>(".tz-pill").forEach((pill) => {
      const r = pill.getBoundingClientRect();
      const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right);
      const dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom);
      pill.style.setProperty("--glow", Math.max(0, 1 - Math.hypot(dx, dy) / GLOW_RADIUS).toFixed(3));
    });
  };
  const clear = () => {
    area.current?.querySelectorAll<HTMLElement>(".tz-pill").forEach((pill) => pill.style.removeProperty("--glow"));
  };

  return (
    <div
      ref={area}
      onPointerMove={glow}
      onPointerLeave={clear}
      onPointerCancel={clear}
      className="tz-pill-mask mx-auto mt-6 max-w-6xl space-y-3 overflow-hidden py-4"
    >
      {rowLists.map((list, r) => {
        const motion = ROW_MOTION[r % ROW_MOTION.length]!;
        const times = Math.ceil(MIN_PILLS / list.length);
        const pills = Array.from({ length: times }, () => list).flat();
        return (
          <div
            key={r}
            className="tz-pill-row flex w-max"
            style={{ animationDuration: `${pills.length * motion.secondsPerPill}s`, animationDelay: motion.delay }}
          >
            {/* Two identical copies; the track slides by half its width, so the loop is seamless. */}
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 || undefined} className="flex gap-3 pr-3">
                {pills.map((client, i) => (
                  <Pill key={`${client.name}-${i}`} client={client} repeat={i >= list.length} />
                ))}
              </ul>
            ))}
          </div>
        );
      })}
    </div>
  );
}
