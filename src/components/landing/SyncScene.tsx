"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import {
  SYNC_DEVICES,
  beamAmount,
  beamPath,
  devicePosition,
  deviceUnit,
  type SyncDevice,
} from "@/components/landing/heroSceneMath";
import DriveApp from "@/components/product/DriveApp";

// "Sync across devices" scene: three devices, each running ToteDrive, line up
// under the docked folder and beams of light connect them. Rendered inside the
// hero's pinned stage (see HeroNew).

interface SceneProps {
  /** Sync-scene progress, 0 to 1. */
  syncP: MotionValue<number>;
  stageW: MotionValue<number>;
  stageH: MotionValue<number>;
}

/**
 * A device's display: ToteDrive laid out at `appWidth` px wide, then scaled down to fit. A smaller
 * appWidth gives a bigger, more readable picture of less of the app.
 */
function Screen({
  width,
  height,
  appWidth,
  ...app
}: {
  width: number;
  height: number;
  appWidth: number;
  rail?: boolean;
  gridClassName?: string;
}) {
  const scale = width / appWidth;
  return (
    <span className="relative block overflow-hidden rounded-[inherit]" style={{ width, height }}>
      <div
        className="pointer-events-none absolute left-0 top-0 origin-top-left overflow-hidden"
        style={{ width: appWidth, height: height / scale, transform: `scale(${scale})` }}
      >
        <DriveApp {...app} />
      </div>
    </span>
  );
}

function Laptop() {
  return (
    <span className="flex h-[110px] w-[200px] flex-col items-center">
      <span className="block h-[101px] w-[176px] rounded-t-[10px] border-[4px] border-b-[5px] border-neutral-700 bg-neutral-700">
        <span className="block overflow-hidden rounded-t-[6px]">
          <Screen width={168} height={92} appWidth={760} gridClassName="@min-[680px]:grid-cols-3" />
        </span>
      </span>
      <span className="relative h-[9px] w-full rounded-b-[10px] rounded-t-[2px] bg-neutral-700">
        <span className="absolute left-1/2 top-0 h-[3px] w-9 -translate-x-1/2 rounded-b bg-neutral-500" />
      </span>
    </span>
  );
}

function Tablet() {
  return (
    <span className="relative block h-[124px] w-[180px] rounded-[16px] border-[6px] border-neutral-700 bg-neutral-700">
      <span className="absolute -top-[8px] right-7 h-[2px] w-5 rounded-full bg-neutral-600" />
      <span className="block overflow-hidden rounded-[10px]">
        <Screen width={168} height={112} appWidth={680} rail gridClassName="@min-[680px]:grid-cols-3" />
      </span>
    </span>
  );
}

function Phone() {
  return (
    <span className="relative block h-[170px] w-[96px] rounded-[22px] border-[6px] border-neutral-700 bg-neutral-700">
      <span className="absolute -right-[8px] top-12 h-7 w-[2px] rounded-full bg-neutral-600" />
      <span className="block overflow-hidden rounded-[16px]">
        <Screen width={84} height={158} appWidth={310} />
      </span>
      <span className="absolute bottom-[4px] left-1/2 h-[2px] w-8 -translate-x-1/2 rounded-full bg-neutral-400" />
    </span>
  );
}

const MOCKUPS = { laptop: Laptop, tablet: Tablet, phone: Phone };

function Device({ device, syncP, stageW, stageH }: SceneProps & { device: SyncDevice }) {
  const Mockup = MOCKUPS[device.id];
  const position = () => devicePosition(syncP.get(), device, stageW.get(), stageH.get());
  const x = useTransform(() => position().x);
  const y = useTransform(() => position().y);
  const scale = useTransform(() => deviceUnit(stageW.get()));

  return (
    // will-change: the live app on each screen is costly to repaint, so the browser keeps it as a layer.
    <motion.div
      aria-hidden
      className="absolute left-0 top-0 z-[22] h-0 w-0 will-change-transform"
      style={{ x, y, scale }}
    >
      <span className="absolute left-0 top-0 flex -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_18px_30px_rgba(0,0,0,0.55)]">
        <Mockup />
      </span>
    </motion.div>
  );
}

export function SyncDevices(props: SceneProps) {
  return (
    <>
      {SYNC_DEVICES.map((device) => (
        <Device key={device.id} device={device} {...props} />
      ))}
    </>
  );
}

// The travelling light is a stack of dashes centred on the same point: long and
// faint on the outside, short and bright in the middle. Together they read as a
// streak that fades in from nothing, peaks, and fades out again, and they follow
// the beam around its corners. Lengths are shares of the beam.
const STREAK = [
  { length: 0.26, opacity: 0.22, color: "#2f8fff", width: 1 },
  { length: 0.17, opacity: 0.3, color: "#3b9dff", width: 1 },
  { length: 0.1, opacity: 0.5, color: "#6cb8ff", width: 1.25 },
  { length: 0.045, opacity: 0.9, color: "#bfe6ff", width: 1.5 },
];
const STREAK_SPAN = STREAK[0].length;
const LOOP_MS = 1900;

function StreakLayer({
  d,
  layer,
  centre,
  core,
}: {
  d: MotionValue<string>;
  layer: (typeof STREAK)[number];
  centre: MotionValue<number>;
  core: boolean;
}) {
  // A dash of this length starts at -offset along the path, so this keeps it centred on `centre`.
  const offset = useTransform(() => layer.length / 2 - centre.get());
  return (
    <motion.path
      d={d}
      pathLength={1}
      fill="none"
      stroke={layer.color}
      strokeWidth={layer.width}
      strokeLinecap="butt"
      strokeOpacity={layer.opacity}
      strokeDasharray={`${layer.length} 3`}
      filter={core ? "url(#tz-beam-glow)" : undefined}
      style={{ strokeDashoffset: offset }}
    />
  );
}

function Beam({
  device,
  index,
  syncP,
  time,
  stageW,
  stageH,
}: SceneProps & { device: SyncDevice; index: number; time: MotionValue<number> }) {
  const d = useTransform(() => beamPath(device, stageW.get(), stageH.get()));
  // The faint track draws in from the folder end as the beam amount goes 0 to 1.
  const lineOffset = useTransform(() => 1 - beamAmount(syncP.get()));
  const lineOpacity = useTransform(() => (beamAmount(syncP.get()) > 0.001 ? 1 : 0));
  // Centre of the streak, looping from just before the folder end to just past the device end.
  const centre = useTransform(() => {
    const cycle = (time.get() / LOOP_MS + index * 0.31) % 1;
    return cycle * (1 + STREAK_SPAN) - STREAK_SPAN / 2;
  });
  const streakOpacity = useTransform(() => seg01(beamAmount(syncP.get())));

  return (
    <>
      <motion.path
        d={d}
        pathLength={1}
        fill="none"
        stroke="#1A5AFF"
        strokeOpacity={0.28}
        strokeWidth={1}
        strokeLinecap="round"
        strokeDasharray="1 1"
        style={{ strokeDashoffset: lineOffset, opacity: lineOpacity }}
      />
      <motion.g style={{ opacity: streakOpacity }}>
        {STREAK.map((layer, i) => (
          <StreakLayer key={i} d={d} layer={layer} centre={centre} core={i === STREAK.length - 1} />
        ))}
      </motion.g>
    </>
  );
}

/** The streak only shows once the beam is (almost) fully drawn. */
const seg01 = (amount: number) => Math.min(1, Math.max(0, (amount - 0.9) / 0.1));

export function SyncBeams({ time, ...props }: SceneProps & { time: MotionValue<number> }) {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 z-[21] h-full w-full overflow-visible">
      <defs>
        {/* userSpaceOnUse: a straight vertical beam has a zero-width bounding box, which would
            collapse an objectBoundingBox filter region and hide the streak entirely. */}
        <filter id="tz-beam-glow" filterUnits="userSpaceOnUse" x="0" y="0" width="100%" height="100%">
          <feGaussianBlur stdDeviation="1" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {SYNC_DEVICES.map((device, i) => (
        <Beam key={device.id} device={device} index={i} time={time} {...props} />
      ))}
    </svg>
  );
}
