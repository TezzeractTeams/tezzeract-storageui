"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";

// The "In short" answer on team and industry pages, set as one large statement whose words light up
// from dim to white as it scrolls through the screen. The full text is always in the HTML, so search
// engines and assistants read it as plain prose; only the opacity animates.

/** A run of text that lights up as one: a single word, or a whole highlighted phrase. */
type Token = { text: string; accent: boolean; start: number; words: number };

/** The brand blue gradient, painted inside the letters of highlighted text. */
const ACCENT =
  "bg-[linear-gradient(90deg,#00A9EE_0%,#1A5AFF_100%)] bg-clip-text text-transparent [-webkit-text-fill-color:transparent]";

/** Splits the answer into words, joining the ones inside "ToteDrive", "pay-as-you-go" or a fact into
 *  one phrase, so the gradient runs across the whole phrase instead of restarting on each word. */
function tokenize(answer: string, facts: readonly string[]): Token[] {
  const lower = answer.toLowerCase();
  const accent = new Array<boolean>(answer.length).fill(false);
  for (const phrase of ["ToteDrive", "pay-as-you-go", ...facts]) {
    const needle = phrase.toLowerCase();
    let at = lower.indexOf(needle);
    while (at !== -1) {
      accent.fill(true, at, at + needle.length);
      at = lower.indexOf(needle, at + needle.length);
    }
  }
  const tokens: Token[] = [];
  const re = /\S+/g;
  let m: RegExpExecArray | null;
  let count = 0;
  while ((m = re.exec(answer))) {
    const isAccent = accent[m.index] ?? false;
    const last = tokens[tokens.length - 1];
    if (isAccent && last?.accent) {
      last.text += " " + m[0];
      last.words += 1;
    } else {
      tokens.push({ text: m[0], accent: isAccent, start: count, words: 1 });
    }
    count += 1;
  }
  return tokens;
}

function Word({
  token,
  progress,
  range,
}: {
  token: Token;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }} className={token.accent ? ACCENT : "text-white"}>
        {token.text}
      </motion.span>{" "}
    </>
  );
}

export default function InShort({ answer, facts }: { answer: string; facts: readonly string[] }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const tokens = tokenize(answer, facts);
  const n = tokens.reduce((sum, t) => sum + t.words, 0);

  return (
    <section className="px-6 py-20 md:py-28">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-4">
          <p className={`text-xs font-medium uppercase tracking-[0.18em] ${ACCENT}`}>In short</p>
          <span aria-hidden="true" className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
        </div>

        <p
          ref={ref}
          className="mt-8 text-[26px] font-light leading-[1.3] tracking-[-0.01em] sm:text-[32px] md:text-[42px] md:leading-[1.22]"
        >
          {reduce
            ? tokens.map((t, i) => (
                <span key={i}>
                  <span className={t.accent ? ACCENT : "text-white"}>{t.text}</span>{" "}
                </span>
              ))
            : tokens.map((t, i) => (
                <Word
                  key={i}
                  token={t}
                  progress={scrollYProgress}
                  range={[t.start / n, (t.start + t.words) / n]}
                />
              ))}
        </p>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-3">
          {facts.map((fact, i) => (
            <li key={fact} className="bg-[#111111] px-6 py-5">
              <span className="text-xs font-light tabular-nums text-white/40">0{i + 1}</span>
              <p className="mt-2 text-base font-light text-white/90">{fact}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
