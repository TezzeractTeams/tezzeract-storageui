"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import { File, FileArchive, FileSpreadsheet, FileText, FileVideo, Image as ImageIcon, MoreHorizontal, Search, Upload } from "lucide-react";
import FolderCard from "@/components/product/FolderCard";
import { productFont } from "@/components/product/font";
import { isMobile } from "@/components/landing/heroSceneMath";

// Last part of the hero scroll scene: a real ToteDrive window rises from the bottom of the stage
// and the hero's folder lands in the empty slot in the middle of its "Folders" row, where it turns
// into the app's own folder tile. The window is the light app screen, set in a dark glowing frame.

/** Where the risen window's top edge sits, measured from the top of the stage. */
export const windowTop = (width: number) => (isMobile(width) ? 104 : 116);

// The landing slot is always the middle column, so it sits on the stage's centre line, where the
// folder already is: the folder only has to move down and shrink, never sideways.
const FOLDERS = [
  { title: "Brand kit", count: 18, meta: "240.5 MB", phone: false },
  { title: "Client proposals", count: 7, meta: "86.2 MB", phone: true },
  null, // the landing slot
  { title: "Product photos", count: 124, meta: "8.4 GB", phone: true },
  { title: "Site backups", count: 5, meta: "16.7 GB", phone: false },
];

/** The folder from the hero, once it has landed: the six files still in it after three were shared. */
const LANDED = { title: "Project files", count: 6, meta: "26.3 GB" };

const FILES = [
  { name: "Project-brief.pdf", size: "2.1 MB", Icon: FileText, color: "text-red-500" },
  { name: "Launch-video.mp4", size: "1.2 GB", Icon: FileVideo, color: "text-purple-600" },
  { name: "Budget-2026.xlsx", size: "84.0 KB", Icon: FileSpreadsheet, color: "text-green-600" },
  { name: "Hero-banner.png", size: "3.8 MB", Icon: ImageIcon, color: "text-[#00a9ee]" },
  { name: "Archive.zip", size: "640.0 MB", Icon: FileArchive, color: "text-amber-600" },
];

// The window runs past the bottom of the stage, so it fades out there instead of ending on a hard line.
const FADE = "linear-gradient(to bottom, #000 0%, #000 62%, transparent 96%)";

export default function HeroDriveWindow({
  y,
  rise,
  swap,
  slotTop,
  slotW,
  slotH,
}: {
  /** Top edge of the window, from the top of the stage. */
  y: MotionValue<number>;
  /** 0 = below the stage, 1 = risen. */
  rise: MotionValue<number>;
  /** 0 = landing slot empty, 1 = the landed folder has turned into the app's folder tile. */
  swap: MotionValue<number>;
  /** Written here: the landing slot's top, width and height inside the window, in px. */
  slotTop: MotionValue<number>;
  slotW: MotionValue<number>;
  slotH: MotionValue<number>;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const slot = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const measure = () => {
      if (!frame.current || !slot.current) return;
      const f = frame.current.getBoundingClientRect();
      const s = slot.current.getBoundingClientRect();
      slotTop.set(s.top - f.top);
      slotW.set(s.width);
      slotH.set(s.height);
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (frame.current) observer.observe(frame.current);
    return () => observer.disconnect();
  }, [slotTop, slotW, slotH]);

  const opacity = useTransform(() => Math.min(1, rise.get() * 2.5));
  const tileScale = useTransform(() => 0.96 + 0.04 * swap.get());

  return (
    <motion.div
      aria-hidden
      className="absolute inset-x-0 top-0 z-0 flex justify-center px-4 md:px-8"
      style={{ y, opacity }}
    >
      {/* Soft brand-blue glow behind the frame. */}
      <div className="pointer-events-none absolute left-1/2 top-[8%] h-[60%] w-[80%] max-w-[1000px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(0,169,238,0.35),rgba(0,55,138,0.15)_60%,transparent)] blur-2xl" />

      <div
        ref={frame}
        className="relative w-full max-w-[1000px] rounded-[22px] border border-white/10 bg-[#0d1626] p-1.5 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] md:rounded-[28px] md:p-2"
        style={{ maskImage: FADE, WebkitMaskImage: FADE }}
      >
        <div className={`${productFont.className} overflow-hidden rounded-[17px] bg-[#f2f2f2] text-left text-[#111827] md:rounded-[21px]`}>
          {/* Top bar */}
          <div className="flex items-center gap-3 border-b border-black/[0.06] bg-white px-3 py-2.5 md:px-5 md:py-3">
            <span className="flex gap-1.5">
              <i className="size-2.5 rounded-full bg-[#ff5f57]" />
              <i className="size-2.5 rounded-full bg-[#febc2e]" />
              <i className="size-2.5 rounded-full bg-[#28c840]" />
            </span>
            <img src="/images/brand/totedrive-full-gradient.svg" alt="ToteDrive" width={103} height={16} className="ml-1 h-4 w-auto md:ml-3" />
            <span className="mx-auto hidden w-[38%] items-center gap-2 rounded-full bg-[#f2f2f2] px-3 py-1.5 text-xs text-[#6b7280] sm:flex">
              <Search className="size-3.5" /> Search files
            </span>
            <span className="ml-auto flex items-center gap-1.5 rounded-full bg-[#1A5AFF] px-3 py-1.5 text-xs font-semibold text-white sm:ml-0">
              <Upload className="size-3.5" /> Upload
            </span>
          </div>

          <div className="p-3 md:p-6">
            <p className="text-xs text-[#6b7280]">My Drive</p>
            <p className="mb-3 mt-3 text-sm font-semibold md:mt-4">Folders</p>
            <div className="grid grid-cols-3 gap-2.5 md:grid-cols-5 md:gap-3.5">
              {FOLDERS.map((folder, i) =>
                folder ? (
                  <div key={folder.title} className={folder.phone ? "" : "hidden md:block"}>
                    <FolderCard title={folder.title} count={folder.count} meta={folder.meta} />
                  </div>
                ) : (
                  <div key={i} ref={slot} className="relative aspect-[544/522] [container-type:inline-size]">
                    <motion.div className="relative" style={{ opacity: swap, scale: tileScale }}>
                      <FolderCard {...LANDED} />
                    </motion.div>
                  </div>
                ),
              )}
            </div>

            <p className="mb-3 mt-5 text-sm font-semibold md:mt-6">Files</p>
            <div className="grid grid-cols-2 gap-2.5 md:grid-cols-5 md:gap-3.5">
              {FILES.map(({ name, size, Icon, color }, i) => (
                <div
                  key={name}
                  className={`relative rounded-2xl border border-[#e5e7eb] bg-white p-3 md:p-4 ${i > 1 ? "hidden md:block" : ""}`}
                >
                  <MoreHorizontal className="absolute right-3 top-3 h-3.5 w-3.5 text-[#565b68]" />
                  <span className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-[10px] bg-black/[0.06]">
                    <Icon className={`h-4 w-4 ${color}`} />
                  </span>
                  <p className="truncate text-[13px] font-bold md:text-[14px]">{name}</p>
                  <p className="text-xs text-[#565b68]">{size}</p>
                </div>
              ))}
            </div>
            <div className="h-24" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
