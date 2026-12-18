"use client";

import { useLayoutEffect, useRef } from "react";
import { motion, useTransform, type MotionValue } from "motion/react";
import {
  ArrowUpDown,
  FileArchive,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Filter,
  LayoutGrid,
  List,
  Plus,
  RefreshCw,
  Search,
  Share2,
  SlidersHorizontal,
} from "lucide-react";
import AppFolderCard from "@/components/product/AppFolderCard";
import { productFont } from "@/components/product/font";
import { isMobile } from "@/components/landing/heroSceneMath";

// Last part of the hero scroll scene: a real ToteDrive window rises from the bottom of the stage
// and the hero's folder lands in the empty slot in the middle of its "Folders" row, where it turns
// into the app's own folder tile. The window is the app's own screen in its dark or light look
// (app-window.css), set in a glowing frame, and follows the site's theme toggle.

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
  { name: "Project-brief.pdf", kind: "PDF", size: "2.1 MB", Icon: FileText, color: "text-[#e5484d]" },
  { name: "Launch-video.mp4", kind: "MP4", size: "1.2 GB", Icon: FileVideo, color: "text-[#8e4ec6]" },
  { name: "Budget-2026.xlsx", kind: "XLSX", size: "84.0 KB", Icon: FileSpreadsheet, color: "text-[#30a46c]" },
  { name: "Hero-banner.png", kind: "PNG", size: "3.8 MB", Icon: FileImage, color: "text-[#12a594]" },
  { name: "Archive.zip", kind: "ZIP", size: "640.0 MB", Icon: FileArchive, color: "text-[#d9a013]" },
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
  
  return (
    <motion.div
      aria-hidden
      className="tz-app absolute inset-x-0 top-0 z-0 flex justify-center px-4 md:px-8"
      style={{ y, opacity }}
    >
      {/* Soft brand-blue glow behind the frame. */}
      <div className="pointer-events-none absolute left-1/2 top-[8%] h-[60%] w-[80%] max-w-[1000px] -translate-x-1/2 rounded-full blur-2xl" style={{ background: "var(--tz-win-glow)" }} />

      <div
        ref={frame}
        className="relative w-full max-w-[1000px] rounded-[22px] border p-1.5 md:rounded-[28px] md:p-2"
        style={{
          maskImage: FADE,
          WebkitMaskImage: FADE,
          background: "var(--tz-win-frame)",
          borderColor: "var(--tz-win-frame-line)",
          boxShadow: "var(--tz-win-frame-shadow)",
        }}
      >
        <div className={`${productFont.className} overflow-hidden rounded-[17px] text-left md:rounded-[21px]`}
          style={{ background: "var(--tz-win-bg)", color: "var(--tz-text)" }}
        >
          {/* The app's centre panel: the workspace card with its header, search, cards and status bar. */}
          <div className="p-2 md:p-3">
            <div className="drive-workspace flex flex-col overflow-hidden">
              <div className="flex flex-col gap-3 px-4 pb-4 pt-4 md:gap-[18px] md:px-7 md:pb-6 md:pt-[22px]">
                <div className="flex items-center justify-between gap-3">
                  <span className="tz-tag">My Drive</span>
                  <div className="flex shrink-0 items-center gap-2">
                    <RefreshCw className="h-4 w-4" style={{ color: "var(--tz-btn-text)" }} />
                    <div className="flex rounded-lg border p-0.5" style={{ borderColor: "var(--tz-gray-line)", background: "var(--tz-surface)" }}>
                      <span className="rounded-lg p-1.5" style={{ background: "var(--tz-gray-line)", color: "var(--tz-text)" }}>
                        <LayoutGrid className="h-4 w-4" />
                      </span>
                      <span className="rounded-lg p-1.5" style={{ color: "var(--tz-gray)" }}>
                        <List className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-end justify-between gap-3">
                  <h1 className="m-0 text-[20px] font-normal tracking-tight md:text-[25px]" style={{ color: "var(--tz-text)" }}>
                    My Drive
                  </h1>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="drive-btn"><ArrowUpDown className="h-3.5 w-3.5" />Sort</span>
                    <span className="drive-btn hidden sm:flex"><Filter className="h-3.5 w-3.5" />Filter</span>
                    <span className="drive-btn hidden sm:flex"><Share2 className="h-3.5 w-3.5" />Share</span>
                    <span className="drive-btn drive-btn-dark"><Plus className="h-3.5 w-3.5" />New</span>
                  </div>
                </div>

                <div className="drive-search">
                  <Search className="absolute left-3.5 top-[21px] h-[18px] w-[18px] -translate-y-1/2" style={{ color: "var(--tz-gray)" }} />
                  <div className="drive-search-field">
                    <span className="flex-1">Search in Drive</span>
                    <SlidersHorizontal className="h-[18px] w-[18px]" />
                  </div>
                </div>
              </div>

              <div className="px-4 pb-6 md:px-7 md:pb-8">
                <div className="drive-grid grid-cols-3 md:grid-cols-5" style={{ gap: "clamp(10px, 1.8cqw, 20px) clamp(10px, 1.6cqw, 18px)" }}>
                  {FOLDERS.map((folder, i) =>
                    folder ? (
                      <div key={folder.title} className={folder.phone ? "" : "hidden md:block"}>
                        <AppFolderCard title={folder.title} count={folder.count} meta={folder.meta} />
                      </div>
                    ) : (
                      <div key={i} ref={slot} className="relative aspect-[180/158] [container-type:inline-size]">
                        <motion.div className="relative" style={{ opacity: swap }}>
                          <AppFolderCard {...LANDED} />
                        </motion.div>
                      </div>
                    ),
                  )}
                  {FILES.map(({ name, kind, size, Icon, color }, i) => (
                    <div key={name} className={`drive-card-wrap ${i > 2 ? "hidden md:block" : ""}`}>
                      <div className="drive-card">
                        <div className="absolute inset-x-[5.4cqw] top-0 flex h-[58%] items-center justify-start">
                          <Icon strokeWidth={1.25} className={`h-[22cqw] w-[22cqw] ${color}`} />
                        </div>
                        <div className="absolute inset-x-[5.4cqw] bottom-[5.4cqw] min-w-0">
                          <div className="truncate text-[max(8px,6cqw)] font-semibold leading-[1.25]" style={{ color: "var(--tz-text)" }}>
                            {name}
                          </div>
                          <p className="m-0 mt-[1cqw] truncate text-[max(7px,4.6cqw)] leading-none" style={{ color: "var(--tz-ink-soft)" }}>
                            {kind} · {size}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="h-16" />
              </div>

              {/* Status bar: what is here, and the card size slider. */}
              <div
                className="flex h-10 shrink-0 items-center gap-6 border-t px-5 text-[12px]"
                style={{ borderColor: "var(--tz-gray-line)", color: "var(--tz-ink-soft)" }}
              >
                <p className="m-0 min-w-0 flex-1 truncate tabular-nums">5 folders · 5 files · 26.3 GB</p>
                <div className="flex shrink-0 items-center gap-2">
                  <span aria-hidden className="h-2 w-2 rounded-[2px]" style={{ background: "var(--tz-gray)" }} />
                  <span className="tz-range w-28" style={{ ["--fill" as string]: "30%" }} />
                  <span aria-hidden className="h-3.5 w-3.5 rounded-[3px]" style={{ background: "var(--tz-gray)" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
