"use client";

// ToteDrive's drive screen, rebuilt from the app (tote-drive: Sidebar, FileList, DriveItemCard).
// Used by the hero's app window and by the screens of the three devices. It lays itself out by its
// own width, not the browser's, so a small device screen gets the narrow layout on any monitor.

import type { CSSProperties, ReactNode } from "react";
import {
  Archive,
  ArrowUpDown,
  Filter,
  HardDrive,
  LayoutGrid,
  List,
  Plus,
  RefreshCw,
  Search,
  Share2,
  SlidersHorizontal,
  Star,
  Trash2,
} from "lucide-react";
import FileFace from "@/components/product/FileFace";
import FolderCard, { FC } from "@/components/product/FolderCard";
import { productFont } from "@/components/product/font";
import { cn } from "@/lib/utils";
import "@/components/product/product.css";

/** The made-up customer whose drive this is. */
const WORKSPACE = "Northlight Studio";

/** The hero's folder as the app shows it: the six files still in it after three were shared. */
export const PROJECT_FILES = { title: "Project files", count: 6, meta: "26.3 GB" };

// Folders first, then files, each sorted by name, as the app lists them.
const FOLDERS = [
  { title: "Client proposals", count: 7, meta: "86.2 MB" },
  PROJECT_FILES,
  { title: "Site backups", count: 5, meta: "16.7 GB" },
  { title: "Team photos", count: 124, meta: "8.4 GB" },
];

const FILES = [
  { name: "Archive.zip", size: "640.0 MB" },
  { name: "Budget-2026.xlsx", size: "84.0 KB" },
  { name: "Hero-banner.png", size: "3.8 MB" },
  { name: "Launch-video.mp4", size: "1.2 GB" },
  { name: "Meeting-notes.docx", size: "42.0 KB" },
  { name: "Pitch-deck.pptx", size: "18.6 MB" },
  { name: "Project-brief.pdf", size: "2.1 MB" },
  { name: "Team-offsite.jpg", size: "5.4 MB" },
];

const SHORTCUTS = ["Client proposals", "Site backups", "Team photos"];
export const CARD_RATIO: CSSProperties = { aspectRatio: `${FC.W} / ${FC.H}` };

function NavGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-4">
      <p className="mb-0.5 px-2.5 text-[10.5px] text-[var(--td-gray)]">{title}</p>
      <div className="flex flex-col gap-px">{children}</div>
    </div>
  );
}

/** The sidebar folded down to its icons, as the app shows it when it is made narrow. */
function SidebarRail() {
  const icon = "size-[18px]";
  const row = "flex size-9 items-center justify-center rounded-[7px] text-[var(--td-ink-soft)]";
  return (
    <div className="flex w-[48px] shrink-0 flex-col items-center gap-1.5 py-5">
      {/* eslint-disable @next/next/no-img-element */}
      <img src="/images/brand/totedrive-icon-white.svg" alt="" className="tz-logo-dark mb-4 h-[18px] w-auto" />
      <img src="/images/brand/totedrive-icon-white.svg" alt="" className="tz-logo-light mb-4 h-[18px] w-auto brightness-0" />
      {/* eslint-enable @next/next/no-img-element */}
      <span className={`${row} bg-[var(--td-line)] text-[var(--td-text)]`}>
        <HardDrive className={icon} />
      </span>
      {[Star, Archive, Trash2].map((Icon, i) => (
        <span key={i} className={row}>
          <Icon className={icon} />
        </span>
      ))}
    </div>
  );
}

function Sidebar() {
  const icon = "size-[15px] shrink-0";
  return (
    <div className="hidden w-[180px] shrink-0 px-1.5 py-5 @min-[680px]:block">
      <div className="mb-4 px-2.5">
        {/* eslint-disable @next/next/no-img-element */}
        <img src="/images/brand/totedrive-full-gradient-icon-white-text.svg" alt="" className="tz-logo-dark h-[14px] w-auto" />
        <img src="/images/brand/totedrive-full-gradient.svg" alt="" className="tz-logo-light h-[14px] w-auto" />
        {/* eslint-enable @next/next/no-img-element */}
      </div>
      <NavGroup title="Drives">
        <span className="td-row td-row-active">
          <HardDrive className={icon} /> {WORKSPACE}
        </span>
      </NavGroup>
      <NavGroup title="Shortcuts">
        {SHORTCUTS.map((name) => (
          <span key={name} className="td-row">
            <i className="size-[9px] shrink-0 rounded-full bg-[var(--td-gray)]" />
            <span className="truncate">{name}</span>
          </span>
        ))}
      </NavGroup>
      <NavGroup title="Essentials">
        <span className="td-row">
          <Star className={icon} /> Starred
        </span>
        <span className="td-row">
          <Archive className={icon} /> Archives
        </span>
        <span className="td-row">
          <Trash2 className={icon} /> Trash
        </span>
      </NavGroup>
    </div>
  );
}

/** Path tag, view switch, title, actions and search, as at the top of the app's file list. */
function Toolbar() {
  const icon = "size-3.5";
  return (
    <div className="flex flex-col gap-3.5 pb-5 @min-[680px]:gap-[18px] @min-[680px]:pb-6">
      <div className="flex items-center justify-between">
        <span className="rounded-[9px] bg-[var(--td-tag)] px-[13px] py-[5px] text-[10px] leading-tight">{WORKSPACE}</span>
        <span className="flex items-center gap-3 text-[var(--td-ink-soft)]">
          <RefreshCw className="size-4" />
          <span className="flex rounded-lg border border-[var(--td-line)] bg-[var(--td-surface)] p-0.5">
            <span className="rounded-lg bg-[var(--td-line)] p-1.5 text-[var(--td-text)]">
              <LayoutGrid className="size-4" />
            </span>
            <span className="p-1.5">
              <List className="size-4" />
            </span>
          </span>
        </span>
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="m-0 text-xl leading-tight tracking-tight @min-[680px]:text-[25px]">{WORKSPACE}</p>
        <div className="flex items-center gap-2">
          <div className="hidden gap-2 @min-[680px]:flex">
            <span className="td-btn">
              <ArrowUpDown className={icon} /> Sort
            </span>
            <span className="td-btn">
              <Filter className={icon} /> Filter
            </span>
            <span className="td-btn">
              <Share2 className={icon} /> Share
            </span>
          </div>
          <span className="td-btn td-btn-new">
            <Plus className={icon} /> New
          </span>
        </div>
      </div>
      <div className="flex h-[42px] items-center gap-3 rounded-full bg-[var(--td-search)] px-3.5 text-[14.5px] text-[var(--td-gray)]">
        <Search className="size-[18px]" />
        <span className="flex-1">Search in Drive</span>
        <SlidersHorizontal className="size-[18px]" />
      </div>
    </div>
  );
}

export default function DriveApp({
  rail = false,
  className,
  gridClassName,
  projectFiles,
}: {
  /** Show the sidebar as icons only. */
  rail?: boolean;
  className?: string;
  gridClassName?: string;
  /** Drawn in place of the "Project files" folder (the hero lands its own folder there). */
  projectFiles?: ReactNode;
}) {
  return (
    <div className="h-full [container-type:inline-size]">
      <div
        className={cn(
          productFont.className,
          "td-app flex gap-3 p-2 text-left @min-[680px]:p-3",
          className,
        )}
      >
        {rail ? <SidebarRail /> : <Sidebar />}
        <div className="td-workspace min-w-0 flex-1 px-4 pb-8 pt-4 @min-[680px]:px-7 @min-[680px]:pt-[22px]">
          <Toolbar />
          <div
            className={cn(
              "grid grid-cols-2 gap-x-3 gap-y-3.5 @min-[680px]:grid-cols-4 @min-[680px]:gap-x-[18px] @min-[680px]:gap-y-5",
              gridClassName,
            )}
          >
            {FOLDERS.map((folder) =>
              folder === PROJECT_FILES && projectFiles ? (
                <div key={folder.title}>{projectFiles}</div>
              ) : (
                <FolderCard key={folder.title} {...folder} />
              ),
            )}
            {FILES.map((file) => (
              <div key={file.name} className="relative [container-type:inline-size]" style={CARD_RATIO}>
                <div className="td-file td-panel">
                  <FileFace {...file} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
