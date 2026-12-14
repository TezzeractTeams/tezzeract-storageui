"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { TezzeractText } from "@/components/ui/TezzeractText";
import ThemeToggle from "@/components/landing/ThemeToggle";
import { SOLUTIONS, SOLUTION_GROUPS, solutionPath } from "@/lib/solutions";

const LINK = "opacity-80 transition-opacity hover:opacity-100";

/** The two columns of solution links, shared by the desktop dropdown and the phone menu. */
function SolutionLinks({ onNavigate }: { onNavigate: () => void }) {
  return (
    <>
      {SOLUTION_GROUPS.map((group) => (
        <div key={group}>
          <p className="text-sm font-medium text-white/45">{group}</p>
          <ul className="mt-3 space-y-1">
            {SOLUTIONS.filter((s) => s.group === group).map((s) => (
              <li key={s.slug}>
                <Link
                  href={solutionPath(s.slug)}
                  onClick={onNavigate}
                  className="block py-2 text-base font-light text-white transition-colors hover:text-[#B6E6FA]"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const hovering = useRef(false);
  // The pill is 80% wide at the top of the page and narrows to 56% as you scroll (both on desktop).
  const [e, setE] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / 160));
      setE(p * p * (3 - 2 * p));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  const lerp = (a: number, b: number) => a + (b - a) * 1;
  const tc = "";

  const closeAll = () => {
    setSolutionsOpen(false);
    setMobileOpen(false);
  };

  useEffect(closeAll, [pathname]);

  useEffect(() => {
    if (!solutionsOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (solutionsOpen) triggerRef.current?.focus();
      closeAll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [solutionsOpen, mobileOpen]);

  return (
    <div className="relative z-50 h-0">
    <nav
      aria-label="Main"
      style={{
        top: lerp(0, 20),
        height: lerp(68, 50),
        width: `calc(var(--pw0) + (var(--pw) - var(--pw0)) * ${e})`,
        borderRadius: lerp(0, 15),
        paddingLeft: lerp(24, 20),
        paddingRight: lerp(24, 5),
        background: `rgba(17, 17, 17, ${lerp(0, 0.8)})`,
        backdropFilter: `blur(${lerp(0, 10)}px)`,
        borderColor: `rgba(255, 255, 255, ${lerp(0, 0.1)})`,
        boxShadow: `0 16px 48px rgba(0, 0, 0, ${lerp(0, 0.5)}), 0 1px 0 rgba(255, 255, 255, ${lerp(0, 0.08)}) inset`,
      }}
      className="fixed left-1/2 z-50 flex gap-6 -translate-x-1/2 items-center justify-between border border-solid [--pw0:94%] [--pw:94%] lg:[--pw0:80%] lg:[--pw:56%]"
    >
      <Link href="/">
        <TezzeractText as="span" className={`font-semibold cursor-pointer ${tc}`}>
          Tote
        </TezzeractText>
      </Link>

      <div className="flex items-center gap-4 text-sm md:gap-6">
        <TezzeractText as="span" className={`${LINK} ${tc} hidden md:inline`}>
          <Link href="/">Home</Link>
        </TezzeractText>

        {/* Opens on hover with a mouse, and on click or Enter otherwise. The negative margin makes the
            hover area reach the panel, so it does not close on the way down. */}
        <div
          className="-my-4 hidden py-4 md:block"
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse") return;
            hovering.current = true;
            setSolutionsOpen(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType !== "mouse") return;
            hovering.current = false;
            setSolutionsOpen(false);
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) setSolutionsOpen(false);
          }}
        >
          <button
            ref={triggerRef}
            type="button"
            aria-expanded={solutionsOpen}
            aria-controls="solutions-menu"
            // A mouse click must not close what hovering has just opened.
            onClick={(e) => setSolutionsOpen((open) => (e.detail > 0 && hovering.current ? true : !open))}
            className={`flex cursor-pointer items-center gap-1 text-base tracking-[-0.03em] text-white ${LINK}`}
          >
            Solutions
            <ChevronDown
              aria-hidden
              className={`h-4 w-4 transition-transform duration-300 ${solutionsOpen ? "rotate-180" : ""}`}
            />
          </button>

          {/* Always in the page (only hidden), so search engines can follow the links. */}
          <div
            id="solutions-menu"
            className={`absolute inset-x-0 top-full border-y border-white/10 bg-[#111111]/95 shadow-2xl shadow-black/60 backdrop-blur-xl transition-all duration-200 ${
              solutionsOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
            }`}
          >
            <div className="mx-auto grid max-w-2xl grid-cols-2 gap-10 px-6 pt-7">
              <SolutionLinks onNavigate={closeAll} />
            </div>
            <div className="mx-auto max-w-2xl px-6 pb-6 pt-4">
              <Link
                href="/features"
                onClick={closeAll}
                className="text-sm font-medium text-white transition-colors hover:text-[#B6E6FA]"
              >
                Features →
              </Link>
            </div>
          </div>
        </div>

        <TezzeractText as="span" className={`${LINK} ${tc} hidden md:inline`}>
          <Link href="/features">Features</Link>
        </TezzeractText>
        <TezzeractText as="span" className={`${LINK} ${tc} hidden md:inline`}>
          <Link href="/company">Company</Link>
        </TezzeractText>
        <TezzeractText as="span" className={`${LINK} ${tc} hidden md:inline`}>
          <Link href="/contact">Contact</Link>
        </TezzeractText>
        <ThemeToggle />
        <a href="#get-started">
          <TezzeractButton className="h-9 max-h-9 px-4 py-2 text-[13px] before:rounded-[inherit]" style={{ borderRadius: lerp(12, 15) }}>Join the waitlist</TezzeractButton>
        </a>
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((open) => !open)}
          className="flex h-9 w-9 cursor-pointer items-center justify-center text-white md:hidden"
        >
          {mobileOpen ? <X aria-hidden className="h-5 w-5" /> : <Menu aria-hidden className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-menu"
          className="absolute inset-x-0 top-full max-h-[calc(100svh-72px)] overflow-y-auto border-y border-white/10 bg-[#111111] px-6 py-5 shadow-2xl shadow-black/60 md:hidden"
        >
          <div className="space-y-5">
            <SolutionLinks onNavigate={closeAll} />
          </div>
          <ul className="mt-5 border-t border-white/10 pt-3">
            {[
              { label: "Home", href: "/" },
              { label: "Features", href: "/features" },
              { label: "Company", href: "/company" },
              { label: "Contact", href: "/contact" },
            ].map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={closeAll} className="block py-2 text-base text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
    </div>
  );
}
