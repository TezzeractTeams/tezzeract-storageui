import type { Metadata } from "next";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PricingComparison from "@/components/landing/Pricing";
import CostCalculator from "@/components/landing/CostCalculator";
import Faq from "@/components/landing/Faq";
import Cta from "@/components/landing/Cta";
import { TezzeractText } from "@/components/ui/TezzeractText";
import { TezzeractButton } from "@/components/ui/TezzeractButton";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Pricing — Tote",
  description: "Simple, pay-as-you-go file storage. No subscriptions, no tiers, no minimums.",
};

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Header */}
      <section className="relative px-6 pt-20 pb-12 text-center md:pt-28 md:pb-16 overflow-hidden">
        {/* Subtle radial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-[380px] w-[600px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,#00A9EE_0%,#00378A_55%,transparent_75%)] opacity-20 blur-3xl"
        />

        <div className="relative mx-auto max-w-4xl">
          <h1 className="tz-heading text-4xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.12]">
            Only pay for the storage you actually use
          </h1>
          <TezzeractText as="p" className="mx-auto mt-5 max-w-xl text-base sm:text-lg opacity-75 font-light leading-relaxed">
            Forget fixed tiers, unused gigabytes, and recurring subscription lock-ins. Tote scales automatically with your files.
          </TezzeractText>
        </div>
      </section>

      {/* Interactive Cost Calculator */}
      <CostCalculator />

      {/* Side-by-Side Comparison with interactive magnetic chips */}
      <PricingComparison />

      {/* Feature Breakdown Table / Highlights */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl xl:max-w-6xl rounded-[32px] sm:rounded-[40px] border border-white/10 bg-[#161616]/90 p-8 sm:p-12 md:p-16 backdrop-blur-xl shadow-2xl">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="tz-heading text-3xl md:text-4xl font-light">
              Built for speed, durability, and peace of mind
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Per-second billing",
                desc: "Metered hourly down to the byte. Upload a file for a day, pay only for that single day.",
              },
              {
                title: "Global CDN distribution",
                desc: "Files served from fast edge nodes worldwide with ultra-low latency.",
              },
              {
                title: "Zero-knowledge security",
                desc: "End-to-end encrypted storage ensuring your files stay confidential and private.",
              },
              {
                title: "Auto file sync",
                desc: "Native apps and web drag-and-drop keeping all your devices seamlessly in sync.",
              },
              {
                title: "Effortless sharing",
                desc: "Generate password-protected and expirable share links with granular permission controls.",
              },
              {
                title: "99.999999999% durability",
                desc: "Multi-datacenter redundancy to ensure your data is safeguarded against hardware failure.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex flex-col rounded-2xl border border-white/5 bg-white/[0.02] p-6 transition-colors hover:border-white/15 hover:bg-white/[0.04]"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#00A9EE]/15 text-[#00A9EE]">
                  <Check className="h-4 w-4" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-white">{item.title}</h3>
                <p className="mt-2 text-sm text-white/60 font-light leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <Faq />

      {/* CTA & Footer */}
      <Cta />
      <Footer />
    </main>
  );
}
