import Link from "next/link";
import { CornerArrow } from "@/components/ui/CornerArrow";
import { pagePath, type Solution } from "@/lib/solutions";

export default function SolutionCard({ solution }: { solution: Solution }) {
  return (
    <Link
      href={pagePath(solution)}
      className="group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-left transition-colors duration-300 hover:border-[#00A9EE]/60 hover:bg-white/[0.06]"
    >
      <span className="text-lg font-light text-white">{solution.name}</span>
      <span className="mt-2 text-sm font-light leading-relaxed text-white/60">{solution.summary}</span>
      <span aria-hidden className="mt-auto flex w-fit items-center gap-2.5 pt-4 text-sm font-thin text-[#B6E6FA]">
        Learn more <CornerArrow />
      </span>
    </Link>
  );
}
