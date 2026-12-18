"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { CornerArrow } from "@/components/ui/CornerArrow";
import { motion, useReducedMotion } from "motion/react";
import { TezzeractText } from "@/components/ui/TezzeractText";

// FAQ: one big card, the same size and brand gradient as the "How it works" step cards, with a
// centred heading and a divided list of questions. One answer is open at a time.

const FAQS = [
  {
    q: "How does pay-as-you-go pricing work?",
    a: "You pay a per-GB rate for the storage you actually use, billed monthly. Add files and the bill goes up; delete them and it goes down. There is no plan to outgrow.",
  },
  {
    q: "Is there a minimum or a monthly subscription?",
    a: "No. There are no minimums, no subscription tiers and no lock-in. If you store nothing, you pay nothing.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. There is nothing to cancel, because there is no contract. Download your files, delete them, and your usage stops billing.",
  },
  {
    q: "How is my data kept secure?",
    a: "Files are encrypted in transit and at rest. You decide who they are shared with, and can take that access back at any time.",
  },
  {
    q: "Which devices can I use?",
    a: "Any with a web browser: computer, tablet or phone. There is nothing to install, and every device opens the same files.",
  },
  {
    q: "Does it matter how often I open my files?",
    a: "No. There is one price list, based on how much you store. A file you open every day and one you haven't opened in years are charged the same way.",
  },
  {
    q: "Can I get a deleted file back?",
    a: "Yes. Deleted files and folders go to the trash, where you can restore them.",
  },
  {
    q: "Where can I see what I'm going to pay?",
    a: "Use the cost calculator on this page to estimate your monthly bill from how much you store.",
  },
];

function Plus({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative block h-5 w-5 shrink-0">
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-white" />
      <span
        className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-50%) rotate(${open ? 90 : 0}deg)` }}
      />
    </span>
  );
}

function Item({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a: string;
  open: boolean;
  onToggle: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const id = useId();

  return (
    <div className="border-b border-white/6">
      <h3 className="font-sans font-light">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={onToggle}
          className="flex w-full cursor-pointer items-center justify-between gap-6 py-5 text-left text-base font-light text-white sm:py-6 sm:text-lg lg:text-xl"
        >
          {q}
          <Plus open={open} />
        </button>
      </h3>
      {/* Closed answers stay in the page (only collapsed), so search engines can read all of them. */}
      <motion.div
        id={id}
        role="region"
        // Takes closed answers out of keyboard and screen-reader reach.
        inert={!open}
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <TezzeractText
          as="p"
          className="max-w-3xl pb-6 text-sm font-light leading-relaxed text-white/65 sm:text-base"
        >
          {a}
        </TezzeractText>
      </motion.div>
    </div>
  );
}

interface FaqProps {
  /** Questions to show; defaults to the general pricing and security set. */
  items?: { q: string; a: string }[];
  intro?: string;
}

export default function Faq({
  items = FAQS,
  intro = "Everything you need to know about pay-as-you-go storage, billing and security.",
}: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="px-4 py-20 text-center sm:px-6 lg:px-8">
      <h2 className="tz-heading text-3xl md:text-[40px] md:leading-[1.15]">
        Questions, answered
      </h2>
      <TezzeractText as="p" className="mx-auto mt-3 max-w-md opacity-70">
        {intro}
      </TezzeractText>

      <div className="mx-auto mt-12 w-full max-w-5xl rounded-[28px] border border-white/10 bg-[linear-gradient(135deg,#131313_0%,#00245a_100%)] px-5 py-6 text-left shadow-2xl shadow-black/60 sm:rounded-[36px] sm:px-10 sm:py-10 lg:rounded-[40px] lg:px-16 lg:py-12 xl:max-w-6xl">
        <div>
          {items.map((item, i) => (
            <Item
              key={item.q}
              q={item.q}
              a={item.a}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <div className="mt-6 flex flex-col items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <p className="text-sm font-light text-white/60 sm:text-base">
            <span className="block text-base font-light text-white sm:text-lg">
              Still have questions?
            </span>
            Our team replies within a day.
          </p>
          <Link
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-2.5 text-sm font-thin text-white transition-colors hover:text-[#B6E6FA] sm:text-base"
          >
            Write to our team <CornerArrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
