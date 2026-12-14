import { Fragment } from "react";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { LEGAL_DOCS, LEGAL_DRAFT, type LegalDoc } from "@/lib/legal";

// One layout for the Privacy Policy and the Terms: a contents list that stays in view on wide
// screens, and numbered sections. Placeholders written as [[...]] in lib/legal are highlighted.

function Text({ children }: { children: string }) {
  const parts = children.split(/(\[\[[^\]]+\]\])/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("[[") ? (
          <mark key={i} className="rounded bg-amber-400/15 px-1 text-amber-200">
            {part.slice(2, -2)}
          </mark>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export default function LegalPage({ doc }: { doc: LegalDoc }) {
  const other = LEGAL_DOCS.find((d) => d.slug !== doc.slug)!;

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="relative overflow-hidden px-6 pt-16 pb-10 text-center md:pt-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[320px] w-[560px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#00A9EE_0%,#00378A_55%,transparent_75%)] opacity-15 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl">
          <h1 className="tz-heading text-4xl font-light leading-[1.12] tracking-tight sm:text-5xl md:text-6xl">
            {doc.title}
          </h1>
          <p className="mt-4 text-sm text-white/50">
            Last updated: <Text>{doc.updated}</Text>
          </p>
          <TezzeractText
            as="p"
            className="mx-auto mt-6 max-w-xl text-base font-light leading-relaxed opacity-75 sm:text-lg"
          >
            {doc.intro}
          </TezzeractText>
        </div>
      </section>

      {LEGAL_DRAFT && (
        <div className="mx-auto max-w-5xl px-6 xl:max-w-6xl">
          <p
            role="note"
            className="rounded-2xl border border-amber-400/30 bg-amber-400/10 px-5 py-4 text-sm font-light leading-relaxed text-amber-100"
          >
            Draft for review. This document hasn&apos;t been approved by a lawyer yet, and the highlighted parts
            still need real details.
          </p>
        </div>
      )}

      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-12 md:grid-cols-[220px_1fr] md:gap-14 xl:max-w-6xl">
        <nav aria-label="Contents" className="md:sticky md:top-28 md:self-start">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#00A9EE]">Contents</p>
          <ol className="mt-4 space-y-2.5 text-sm font-light text-white/60">
            {doc.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="transition-colors hover:text-white">
                  {i + 1}. {s.heading}
                </a>
              </li>
            ))}
          </ol>
          <Link
            href={`/${other.slug}`}
            className="mt-6 inline-block text-sm font-medium text-[#B6E6FA] transition-colors hover:text-white"
          >
            {other.title} →
          </Link>
        </nav>

        <article className="min-w-0 border-t border-white/10">
          {doc.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="scroll-mt-28 border-b border-white/10 py-8 md:py-10">
              <h2 data-no-reveal className="font-sans text-xl font-light tracking-tight text-white sm:text-2xl">
                <span className="mr-2 text-white/35">{i + 1}.</span>
                {s.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base font-light leading-relaxed text-white/70">
                {s.paragraphs?.map((p) => (
                  <p key={p}>
                    <Text>{p}</Text>
                  </p>
                ))}
                {s.items && (
                  <ul className="list-disc space-y-2 pl-5 marker:text-[#00A9EE]">
                    {s.items.map((item) => (
                      <li key={item}>
                        <Text>{item}</Text>
                      </li>
                    ))}
                  </ul>
                )}
                {s.after?.map((p) => (
                  <p key={p}>
                    <Text>{p}</Text>
                  </p>
                ))}
              </div>
            </section>
          ))}
        </article>
      </div>

      <Footer />
    </main>
  );
}
