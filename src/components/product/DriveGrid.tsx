// Rebuilt from ToteDrive (components/DriveItemCard.tsx, FileIcon.tsx), with sample data.

import { File, FileArchive, FileSpreadsheet, FileText, FileVideo, Image as ImageIcon, MoreHorizontal } from "lucide-react";
import FolderCard from "@/components/product/FolderCard";
import { productFont } from "@/components/product/font";

const FOLDERS = [
  { title: "Brand kit", count: 18, meta: "240.5 MB" },
  { title: "Client proposals", count: 7, meta: "86.2 MB" },
  { title: "Product photos", count: 124, meta: "8.4 GB" },
  { title: "Site backups", count: 5, meta: "16.7 GB" },
];

const FILES = [
  { name: "Project-brief.pdf", size: "2.1 MB", Icon: FileText, color: "text-red-500" },
  { name: "Launch-video.mp4", size: "1.2 GB", Icon: FileVideo, color: "text-purple-600" },
  { name: "Budget-2026.xlsx", size: "84.0 KB", Icon: FileSpreadsheet, color: "text-green-600" },
  { name: "Hero-banner.png", size: "3.8 MB", Icon: ImageIcon, color: "text-[#00a9ee]" },
  { name: "Archive.zip", size: "640.0 MB", Icon: FileArchive, color: "text-amber-600" },
  { name: "Meeting-notes.txt", size: "18.0 KB", Icon: File, color: "text-gray-500" },
];

export default function DriveGrid() {
  return (
    <div className={`${productFont.className} rounded-[22px] bg-[#f2f2f2] p-5 text-left text-[#111827]`}>
      <p className="mb-3 text-sm font-semibold">Folders</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {FOLDERS.map((folder) => (
          <FolderCard key={folder.title} {...folder} />
        ))}
      </div>

      <p className="mb-3 mt-5 text-sm font-semibold">Files</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {FILES.map(({ name, size, Icon, color }) => (
          <div key={name} className="relative rounded-2xl border border-[#e5e7eb] bg-white p-4">
            <MoreHorizontal className="absolute right-3 top-3 h-3.5 w-3.5 text-[#565b68]" />
            <span className="mb-2.5 flex h-8 w-8 items-center justify-center rounded-[10px] bg-black/[0.06]">
              <Icon className={`h-4 w-4 ${color}`} />
            </span>
            <p className="truncate text-[14.5px] font-bold">{name}</p>
            <p className="text-xs text-[#565b68]">{size}</p>
            <span className="mt-1.5 inline-flex rounded-full border border-gray-200 bg-gray-100 px-2 py-0.5 text-xs font-medium uppercase text-gray-600">
              {name.split(".").pop()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
