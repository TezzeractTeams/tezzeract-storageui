import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** The arrow after every "Learn more" style link: a corner arrow in a ring that turns to point
 *  right when its link (or the card around it) is hovered or focused. The link needs `group`. */
export function CornerArrow({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-grid size-7 shrink-0 place-items-center rounded-full border border-[#B6E6FA]/35 text-[#B6E6FA]",
        // Tailwind v4 turns it with the CSS `rotate` property (not `transform`), so that is what animates.
        "transition-[rotate,background-color,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "group-hover:rotate-45 group-hover:border-[#00A9EE]/60 group-hover:bg-[#00A9EE]/20",
        "group-focus-visible:rotate-45 group-focus-visible:border-[#00A9EE]/60 group-focus-visible:bg-[#00A9EE]/20",
        "motion-reduce:transition-none",
        className
      )}
    >
      <ArrowUpRight className="size-3.5" strokeWidth={1.5} />
    </span>
  );
}
