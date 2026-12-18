// Rebuilt from ToteDrive (tote-drive/components/DriveItemCard.tsx and FileIcon.tsx): what a file card
// shows, a thin-line icon in its file type's colour, then the name with its type and size below.
// Sized in cqw, so the card around it needs [container-type:inline-size].

import {
  File,
  FileArchive,
  FileChartPie,
  FileCode,
  FileImage,
  FileMusic,
  FilePen,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Folder,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import "@/components/product/product.css";

const FAMILIES: { exts: string[]; Icon: LucideIcon; color: string }[] = [
  { exts: ["pdf"], Icon: FileText, color: "#e5484d" },
  { exts: ["doc", "docx"], Icon: FileText, color: "#3b82f6" },
  { exts: ["xls", "xlsx", "csv"], Icon: FileSpreadsheet, color: "#30a46c" },
  { exts: ["ppt", "pptx", "key"], Icon: FileChartPie, color: "#f76b15" },
  { exts: ["jpg", "jpeg", "png", "gif", "webp", "svg"], Icon: FileImage, color: "#12a594" },
  { exts: ["mp4", "mov", "webm"], Icon: FileVideo, color: "#8e4ec6" },
  { exts: ["mp3", "wav", "flac"], Icon: FileMusic, color: "#d6409f" },
  { exts: ["zip", "rar", "7z", "gz"], Icon: FileArchive, color: "#d9a013" },
  { exts: ["js", "ts", "html", "css"], Icon: FileCode, color: "#5b7cfa" },
  { exts: ["psd", "ai", "fig", "sketch"], Icon: FilePen, color: "#e93d82" },
];

/** A name ending in "/" is a folder. `muted` draws the icon in the text colour instead of its own. */
export default function FileFace({ name, size, muted = false }: { name: string; size: string; muted?: boolean }) {
  const isFolder = name.endsWith("/");
  const ext = name.split(".").pop()!.toLowerCase();
  const family = isFolder ? { Icon: Folder, color: "#00a9ee" } : FAMILIES.find((f) => f.exts.includes(ext));
  const Icon = family?.Icon ?? File;

  return (
    <div className="absolute inset-0 text-left">
      <div className="absolute inset-x-[5.4cqw] top-0 flex h-[58%] items-center">
        <Icon
          className={cn("size-[22cqw]", muted && "opacity-50")}
          strokeWidth={1.25}
          style={{ color: muted ? undefined : (family?.color ?? "#8b8f98") }}
        />
      </div>
      <div className="absolute inset-x-[5.4cqw] bottom-[5.4cqw]">
        <p className="m-0 truncate text-[max(10px,6cqw)] leading-[1.25]">{name.replace("/", "")}</p>
        <p className="m-0 mt-[1cqw] truncate text-[max(9px,4.6cqw)] leading-none opacity-65">
          {isFolder ? "Folder" : ext.toUpperCase()} · {size}
        </p>
      </div>
    </div>
  );
}
