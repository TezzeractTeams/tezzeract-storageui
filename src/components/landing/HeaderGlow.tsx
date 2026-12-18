import AuroraBackground from "@/components/landing/AuroraBackground";

// The animated aurora glow from the home page hero, for the top of every other page. The mask fades
// it out toward the edges and bottom, so it sits behind the header without a hard edge.

const MASK = "radial-gradient(ellipse 70% 65% at 50% 22%, #000 30%, transparent 100%)";

export default function HeaderGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 isolate h-[560px] opacity-80"
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    >
      <AuroraBackground />
    </div>
  );
}
