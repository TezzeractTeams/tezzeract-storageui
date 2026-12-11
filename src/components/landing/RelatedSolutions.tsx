"use client";

import { useState } from "react";
import Link from "next/link";
import FloatingImage from "@/components/landing/FloatingImage";
import { solutionPath, type Solution } from "@/lib/solutions";

// Expanding panels: the hovered (or keyboard-focused) panel opens wider and shows its text and
// button; the others narrow to their name and image. Stacked and fully open on phones.

export default function RelatedSolutions({ items }: { items: Solution[] }) {
  const [active, setActive] = useState(0);

  return (
    <ul className="mx-auto mt-10 flex max-w-5xl flex-col gap-4 md:flex-row xl:max-w-6xl">
      {items.map((item, i) => {
        const open = active === i;
        return (
          <li
            key={item.slug}
            className={`min-w-0 md:basis-0 md:transition-[flex-grow] md:duration-500 md:ease-out motion-reduce:transition-none ${
              open ? "md:grow-[2.4]" : "md:grow"
            }`}
          >
            <Link
              href={solutionPath(item.slug)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`relative block h-[320px] overflow-hidden rounded-[28px] border bg-[linear-gradient(135deg,#131313_0%,#00245a_100%)] text-left shadow-2xl shadow-black/60 transition-colors duration-500 sm:rounded-[36px] md:h-[360px] lg:rounded-[40px] ${
                open ? "border-[#00A9EE]/50" : "border-white/10"
              }`}
            >
              <span
                className={`absolute right-[10%] top-[5%] block h-[52%] w-[80%] transition-all duration-500 ease-out motion-reduce:transition-none ${
                  open ? "md:right-[2%] md:top-[8%] md:h-[84%] md:w-[46%]" : "md:h-[56%]"
                }`}
              >
                <FloatingImage
                  src={item.helps[0].image}
                  alt=""
                  index={i}
                  sizes="(min-width: 768px) 300px, 60vw"
                  className="inset-0 z-auto"
                />
              </span>

              <span className="absolute inset-x-0 bottom-0 block p-6 lg:p-10">
                <span className="block text-2xl font-light tracking-tight text-white lg:text-3xl">
                  {item.name}
                </span>
                <span
                  className={`mt-2 block max-w-xs text-sm font-light leading-relaxed text-white/65 transition-opacity duration-300 md:max-w-[16rem] lg:max-w-xs ${
                    open ? "md:opacity-100 md:delay-200" : "md:h-0 md:overflow-hidden md:opacity-0"
                  }`}
                >
                  {item.summary}
                </span>
                <span aria-hidden className="mt-4 block text-sm font-medium text-[#B6E6FA]">
                  Learn more →
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
