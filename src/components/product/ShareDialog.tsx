// Rebuilt from ToteDrive (components/ShareModal.tsx, ui/Modal.tsx). A picture of the dialog:
// sample data, nothing is sent or saved.

import { Copy, Link2, UserPlus, X } from "lucide-react";
import { productFont } from "@/components/product/font";

const PEOPLE = [
  { email: "owner@example.com", role: "Editor", owner: true },
  { email: "anabella@example.com", role: "Editor", owner: false },
  { email: "alex@example.com", role: "Viewer", owner: false },
];

const FIELD = "rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm";
const CTA =
  "rounded-xl border border-white/40 bg-[radial-gradient(64.46%_80%_at_50.53%_0%,#009be9_0%,#00378a_100%)] px-6 py-2.5 text-sm font-light text-white";

export default function ShareDialog({ name = "Product photos" }: { name?: string }) {
  return (
    <div
      aria-label={`Share ${name}`}
      role="img"
      className={`${productFont.className} w-full max-w-md rounded-xl border border-gray-200 bg-white text-left text-[#111827] shadow-[0_24px_60px_-20px_rgba(0,55,138,0.45)]`}
    >
      <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
        <p className="text-lg font-semibold">Share “{name}”</p>
        <X className="h-4 w-4 text-gray-700" />
      </div>

      <div className="space-y-6 px-6 py-4">
        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <UserPlus className="h-4 w-4" /> Share with people
          </p>
          <div className="flex flex-wrap gap-2">
            <span className={`${FIELD} min-w-[150px] flex-1 text-gray-400`}>Email address</span>
            <span className={FIELD}>Viewer</span>
            <span className={CTA}>Share</span>
          </div>
        </div>

        <ul className="space-y-2">
          {PEOPLE.map((person) => (
            <li key={person.email} className="flex items-center justify-between gap-2 text-sm">
              <span className="truncate">{person.email}</span>
              <span className="flex items-center gap-2">
                <span className={`${FIELD} py-1 text-xs ${person.owner ? "opacity-50" : ""}`}>{person.role}</span>
                <X className={`h-4 w-4 text-gray-400 ${person.owner ? "invisible" : ""}`} />
              </span>
            </li>
          ))}
        </ul>

        <div>
          <p className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <Link2 className="h-4 w-4" /> Link sharing
          </p>
          <p className="flex items-center gap-2 text-sm">
            <span className="flex h-3.5 w-3.5 items-center justify-center rounded-[3px] bg-[#00378a] text-[10px] text-white">✓</span>
            Anyone with the link
          </p>
          <div className="mt-2 flex gap-2">
            <span className={`${FIELD} min-w-0 flex-1 truncate text-xs`}>https://drive.example.com/share/8f3k2a</span>
            <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300">
              <Copy className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>

      <div className="flex justify-end border-t border-gray-200 px-6 py-4">
        <span className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium">Done</span>
      </div>
    </div>
  );
}
