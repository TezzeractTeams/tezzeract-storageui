"use client";

import { useEffect, useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { TezzeractButton } from "@/components/ui/TezzeractButton";

// Opens when the visitor clicks any "Get started" / "Join the waitlist" link (href="#get-started"),
// and saves their email to the Brevo list through /api/waitlist.

const FIELD =
  "w-full rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-base font-light text-white placeholder:text-white/35 outline-none transition-colors focus:border-[#00A9EE]/70 focus:bg-white/[0.06]";

export default function WaitlistModal() {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href="#get-started"]');
      if (!link) return;
      e.preventDefault();
      setStatus("idle");
      setError("");
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          website: data.get("website"),
        }),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => null))?.error ?? "Something went wrong.");
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="waitlist-title"
        className="relative w-full max-w-md rounded-2xl border border-white/10 bg-[#111111] p-8 shadow-2xl shadow-black/60"
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setOpen(false)}
          className="absolute right-4 top-4 cursor-pointer text-white/60 transition-colors hover:text-white"
        >
          <X aria-hidden className="h-5 w-5" />
        </button>

        {status === "done" ? (
          <div role="status" className="py-6 text-center">
            <h2 id="waitlist-title" className="tz-heading text-2xl">You&apos;re on the list</h2>
            <p className="mt-3 text-base font-light text-white/65">
              Thanks for joining. We&apos;ll email you as soon as Tote opens up.
            </p>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="grid gap-4 text-left">
            <h2 id="waitlist-title" className="tz-heading text-2xl">Join the waitlist</h2>
            <p className="text-base font-light text-white/65">Be first in line when Tote opens up.</p>
            <input name="name" type="text" autoComplete="given-name" placeholder="Name (optional)" className={FIELD} />
            <input name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={FIELD} />
            {/* Honeypot: hidden from people, filled in by bots. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
            {error && (
              <p role="alert" className="text-sm text-red-400">
                {error}
              </p>
            )}
            <TezzeractButton type="submit" disabled={status === "sending"} className="w-full">
              {status === "sending" ? "Joining…" : "Join the waitlist"}
            </TezzeractButton>
          </form>
        )}
      </div>
    </div>
  );
}
