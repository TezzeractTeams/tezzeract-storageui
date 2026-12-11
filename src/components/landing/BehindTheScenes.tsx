"use client";

import { useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from "motion/react";

export interface GalleryPhoto {
  src: string;
  alt: string;
  /** Which part of the photo a small tile shows, and how far it is cropped in. */
  focus?: string;
  zoom?: number;
}

// The grid, in fractions of the frame. A tile is `cell` wide and tall, so the centre photo, scaled
// by `cell`, fits its slot exactly and fills the frame at scale 1.
const LAYOUT = {
  wide: { cell: 0.185, pitch: 0.2, cols: [-2, -1, 0, 1, 2], rows: [-2, -1, 0, 1, 2] },
  narrow: { cell: 0.31, pitch: 0.332, cols: [-1, 0, 1], rows: [-3, -2, -1, 0, 1, 2, 3] },
};

// How far below its place each column starts, as a share of the frame height. All rise from the
// bottom; the different distances make them travel at different speeds.
const START = [0.35, 0.6, 0.25, 0.7, 0.45];

const QUERY = "(min-width: 768px)";
const subscribe = (change: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", change);
  return () => media.removeEventListener("change", change);
};

function useWide() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => true,
  );
}

function Tile({ photo }: { photo: GalleryPhoto }) {
  return (
    <Image
      src={photo.src}
      alt=""
      fill
      sizes="(min-width: 768px) 40vw, 80vw"
      className="object-cover"
      style={{ objectPosition: photo.focus, transformOrigin: photo.focus, scale: photo.zoom }}
    />
  );
}

/** One column of the grid, sliding into place. The centre photo's slot is left empty. */
function Column({
  col,
  index,
  layout,
  photos,
  progress,
  height,
}: {
  col: number;
  index: number;
  layout: (typeof LAYOUT)["wide"];
  photos: GalleryPhoto[];
  progress: MotionValue<number>;
  height: MotionValue<number>;
}) {
  const y = useTransform(() => gather(progress.get()) * START[index % START.length]! * height.get());
  const { cell, pitch, rows } = layout;

  return (
    <motion.div className="pointer-events-none absolute inset-0" style={{ y }}>
      {rows.map((row, r) =>
        col === 0 && row === 0 ? null : (
          <div
            key={row}
            className="pointer-events-auto absolute overflow-hidden rounded-md grayscale transition-[filter] duration-500 hover:grayscale-0"
            style={{
              width: `${cell * 100}%`,
              height: `${cell * 100}%`,
              left: `${50 + col * pitch * 100 - cell * 50}%`,
              top: `${50 + row * pitch * 100 - cell * 50}%`,
            }}
          >
            <Tile photo={photos[(index * rows.length + r) % photos.length]!} />
          </div>
        ),
      )}
    </motion.div>
  );
}

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => v * v * (3 - 2 * v);
/** 1 while the columns are still apart, 0 once the grid has formed. */
const gather = (p: number) => 1 - ease(clamp(p / 0.4));
/** 0 while the grid is on screen, 1 once the centre photo fills the frame. */
const zoom = (p: number) => ease(clamp((p - 0.48) / 0.4));

function Gallery({ hero, photos }: { hero: GalleryPhoto; photos: GalleryPhoto[] }) {
  const track = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const layout = useWide() ? LAYOUT.wide : LAYOUT.narrow;
  const { scrollYProgress } = useScroll({ target: track, offset: ["start end", "end end"] });
  const height = useTransform(() => {
    scrollYProgress.get();
    return frame.current?.offsetHeight ?? 0;
  });

  // The grid and the centre photo grow together, so the others are pushed out of view.
  const gridScale = useTransform(() => Math.pow(1 / layout.cell, zoom(scrollYProgress.get())));
  const heroScale = useTransform(() => gridScale.get() * layout.cell);
  const middle = Math.floor(layout.cols.length / 2);
  const heroY = useTransform(
    () => gather(scrollYProgress.get()) * START[middle % START.length]! * height.get(),
  );
  const heroRadius = useTransform(() => (1 - zoom(scrollYProgress.get())) * (6 / layout.cell));

  const fade = useTransform(() => zoom(scrollYProgress.get()));
  // Black and white in the grid like the others; colour comes in by itself as it fills the screen.
  const heroGray = useTransform(() => 1 - zoom(scrollYProgress.get()));
  // On phones the grid's frame is shorter than the screen, so the centre photo also gets taller as it
  // grows, until it covers the whole screen. On wide screens the two are already the same height.
  const heroHeight = useTransform(() => {
    const grid = height.get();
    const screen = frame.current?.parentElement?.offsetHeight ?? grid;
    return grid ? grid + zoom(scrollYProgress.get()) * (screen - grid) : "100%";
  });
  const heroTop = useTransform(() => {
    const h = heroHeight.get();
    return typeof h === "number" ? (height.get() - h) / 2 : 0;
  });

  return (
    <div ref={track} className="relative h-[220svh] md:h-[300svh]">
      <div className="sticky top-0 flex h-svh items-center overflow-hidden">
        {/* The grid's frame: full height on wide screens, square on phones so the tiles aren't slivers. */}
        <div ref={frame} className="relative h-[min(100svh,100vw)] w-full md:h-full">
          <motion.div className="absolute inset-0" style={{ scale: gridScale }}>
            {layout.cols.map((col, i) => (
              <Column
                key={col}
                col={col}
                index={i}
                layout={layout}
                photos={photos}
                progress={scrollYProgress}
                height={height}
              />
            ))}
          </motion.div>
          <motion.div
            className="group absolute inset-x-0 overflow-hidden"
            style={{
              height: heroHeight,
              top: heroTop,
              scale: heroScale,
              y: heroY,
              borderRadius: heroRadius,
              "--gray": heroGray,
            } as MotionStyle}
          >
            <Image src={hero.src} alt={hero.alt} fill sizes="(min-width: 768px) 100vw, 330vw" quality={90}
              className="object-cover grayscale-(--gray) transition-[filter] duration-300 group-hover:grayscale-0"
            />
          </motion.div>
        </div>
        {/* Melts the bottom edge into the page, so the full photo doesn't end on a hard line. */}
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[32svh] bg-linear-to-t from-background via-background/60 to-transparent"
          style={{ opacity: fade }}
        />
      </div>
    </div>
  );
}

/** A photo grid that gathers as you scroll, then grows its centre photo to fill the screen. */
export default function BehindTheScenes({ hero, photos }: { hero: GalleryPhoto; photos: GalleryPhoto[] }) {
  // Visitors who prefer less motion get the photo and a still grid.
  if (useReducedMotion()) {
    return (
      <div className="mx-auto mt-10 max-w-5xl px-4 xl:max-w-6xl">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[24px]">
          <Image src={hero.src} alt={hero.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-3 md:grid-cols-6">
          {photos.slice(0, 6).map((photo, i) => (
            <div key={i} className="relative aspect-square overflow-hidden rounded-xl grayscale transition-[filter] duration-500 hover:grayscale-0">
              <Tile photo={photo} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return <Gallery hero={hero} photos={photos} />;
}
