"use client";

import { motion, useReducedMotion } from "motion/react";
import type { TeamPage } from "@/lib/teams";
import { TEAM_ICONS } from "@/components/landing/teamIcons";

// The signature section of a team page: five moments from a real working week, each paired with the
// ToteDrive feature that handles it. A row of five on wide screens, a vertical timeline on phones.

export default function TeamWeek({ week }: { week: TeamPage["week"] }) {
  const reduce = useReducedMotion();

  return (
    <ol className="relative mx-auto mt-12 grid max-w-5xl gap-5 lg:grid-cols-5 lg:grid-rows-[auto_auto] lg:gap-x-4 lg:gap-y-0 xl:max-w-6xl">
      {/* The line the days hang from: across on wide screens, down the left on phones. */}
      <span
        aria-hidden
        className="absolute left-[11px] top-3 bottom-3 w-px bg-gradient-to-b from-[#00A9EE]/60 via-white/15 to-transparent lg:inset-x-[10%] lg:bottom-auto lg:top-[11px] lg:h-px lg:w-auto lg:bg-gradient-to-r"
      />
      {week.map((item, i) => {
        const Icon = TEAM_ICONS[item.icon];
        return (
          <motion.li
            key={item.day}
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -15% 0px" }}
            transition={{ duration: 0.6, delay: reduce ? 0 : i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative pl-10 lg:row-span-2 lg:grid lg:grid-rows-subgrid lg:pl-0 lg:pt-10"
          >
            <span
              aria-hidden
              className="absolute left-0 top-0 flex h-[23px] w-[23px] items-center justify-center rounded-full border border-[#00A9EE]/60 bg-[#0b1220] lg:left-1/2 lg:-translate-x-1/2"
            >
              <span className="h-2 w-2 rounded-full bg-[#00A9EE]" />
            </span>

            <div className="flex h-full flex-col overflow-hidden rounded-[24px] lg:row-span-2 lg:grid lg:grid-rows-subgrid border border-white/10 bg-white/[0.03]">
              <div className="flex-1 p-5 lg:p-6">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#00A9EE]">{item.day}</p>
                <p className="mt-3 text-base font-light leading-relaxed text-white/80">{item.moment}</p>
              </div>
              <div className="border-t border-white/10 bg-[linear-gradient(135deg,rgba(0,55,138,0.35)_0%,rgba(19,19,19,0)_100%)] p-5 lg:p-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00A9EE]/15 text-[#00A9EE]">
                  <Icon aria-hidden className="h-[18px] w-[18px]" />
                </span>
                <h3 className="mt-3 text-base font-medium text-white">{item.feature}</h3>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-white/60">{item.body}</p>
              </div>
            </div>
          </motion.li>
        );
      })}
    </ol>
  );
}
