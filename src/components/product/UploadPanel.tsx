// Rebuilt from ToteDrive (components/TransferProgressPanel.tsx). `progress` (0 to 1) drives it,
// so a scroll scene can fill it.

import { ChevronDown, File, X } from "lucide-react";
import { productFont } from "@/components/product/font";

const FILE_COUNT = 9;
const TOTAL_GB = 26.3;

export default function UploadPanel({ progress = 0.62 }: { progress?: number }) {
  const p = Math.min(1, Math.max(0, progress));
  const done = p === 1;
  const percent = Math.floor(p * 100);
  const radius = 10.75;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      className={`${productFont.className} w-72 overflow-hidden rounded-xl border border-blue-200 bg-white text-left shadow-[0_16px_40px_-16px_rgba(0,55,138,0.45)]`}
    >
      <div className="flex items-center justify-between gap-2 border-b border-gray-100 px-3 py-2.5">
        <p className="truncate text-sm font-medium text-gray-900">{done ? "Upload complete" : "Uploading"}</p>
        <span className="flex gap-1.5 text-gray-500">
          <ChevronDown className="h-4 w-4" />
          <X className={`h-4 w-4 ${done ? "" : "opacity-40"}`} />
        </span>
      </div>
      <div className="flex items-center gap-3 px-3 py-3">
        <File className="h-5 w-5 shrink-0 text-gray-400" />
        <div className="min-w-0 flex-1">
          {done ? (
            <p className="truncate text-sm text-gray-700">{FILE_COUNT} files uploaded</p>
          ) : (
            <>
              <p className="truncate text-sm text-gray-700">
                {(p * TOTAL_GB).toFixed(1)} GB of {TOTAL_GB} GB ({percent}%)
              </p>
              <p className="truncate text-xs text-gray-500">
                File {Math.min(Math.floor(p * FILE_COUNT) + 1, FILE_COUNT)} of {FILE_COUNT}
              </p>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-gray-200">
                <div className="h-full rounded-full bg-[#00a9ee]" style={{ width: `${percent}%` }} />
              </div>
            </>
          )}
        </div>
        {!done && (
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden className="shrink-0 -rotate-90" fill="none" strokeWidth="2.5">
            <circle cx="12" cy="12" r={radius} stroke="#e5e7eb" />
            <circle
              cx="12"
              cy="12"
              r={radius}
              stroke="#00a9ee"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - p)}
            />
          </svg>
        )}
      </div>
    </div>
  );
}
