"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

export interface Value {
  title: string;
  body: string;
  image: string;
}

function Card({ value, index }: { value: Value; index: number }) {
  return (
    <>
      <p className="text-sm text-[#00A9EE]">0{index + 1}</p>
      <h3 className="mt-2 text-xl font-light text-white sm:text-2xl">{value.title}</h3>
      <div className="relative mt-4 h-[min(34svh,320px)] overflow-hidden rounded-[24px] border border-white/10 bg-[linear-gradient(135deg,#1a1a1a_0%,#00245a_100%)] sm:rounded-[28px]">
        <Image src={value.image} alt="" fill sizes="(min-width: 768px) 440px, 80vw" className="object-contain p-6 sm:p-8" />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">{value.body}</p>
    </>
  );
}

/** The cards sit in one row that slides sideways while the page holds still. */
function Row({ values, heading }: { values: Value[]; heading: ReactNode }) {
  const track = useRef<HTMLDivElement>(null);
  const view = useRef<HTMLDivElement>(null);
  const row = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0);

  // How far the row has to travel for its last card to come fully into view.
  useEffect(() => {
    const measure = () => setDistance(Math.max(0, row.current!.offsetWidth - view.current!.offsetWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(view.current!);
    observer.observe(row.current!);
    return () => observer.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  // A short rest at each end, so the first and last cards can be read.
  const x = useTransform(() => -distance * Math.min(1, Math.max(0, (scrollYProgress.get() - 0.06) / 0.88)));

  return (
    <div ref={track} className="relative" style={{ height: `calc(100svh + ${distance}px)` }}>
      <div ref={view} className="sticky top-0 flex h-svh flex-col justify-center overflow-hidden pt-16">
        <div className="px-4">{heading}</div>
        <motion.ul
          ref={row}
          className="mt-8 flex w-max gap-4 px-4 sm:mt-10 sm:gap-6 md:px-[max(2rem,calc((100vw-72rem)/2))]"
          style={{ x }}
        >
          {values.map((value, i) => (
            <motion.li
              key={value.title}
              className="w-[78vw] max-w-[440px] shrink-0 md:w-[40vw]"
              initial={{ opacity: 0, filter: "blur(8px)", y: 24 }}
              whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: (i % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card value={value} index={i} />
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </div>
  );
}

export default function ValuesRow({ values, heading }: { values: Value[]; heading: ReactNode }) {
  // Visitors who prefer less motion get the cards in a still grid.
  if (useReducedMotion()) {
    return (
      <div className="px-4 py-16 sm:px-6 lg:px-8">
        {heading}
        <ul className="mx-auto mt-10 grid max-w-5xl gap-8 sm:grid-cols-2 xl:max-w-6xl">
          {values.map((value, i) => (
            <li key={value.title}>
              <Card value={value} index={i} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return <Row values={values} heading={heading} />;
}
