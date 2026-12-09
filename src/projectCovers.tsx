import type { ReactNode } from "react";

/*
  Embedded product-UI schematic diagrams in Cal.com's visual language:
  clean light-gray card floor (#f5f5f5 / dark #141414), crisp monochrome
  widget chrome (#ffffff / dark #1f1f1f with 1px hairline), primary ink
  geometry, and minimal semantic data highlights — no background grid or glow.
*/

const VIEW_W = 400;
const VIEW_H = 176;
/** The drawings were laid out on a 120-unit frame; this keeps them centred. */
const DRAW_OFFSET = (176 - 120) / 2;

/** The ground, shared by the artwork and the band it sits in. */
export const COVER_BG = "bg-surface-card dark:bg-[#141414]";

const Frame = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
    preserveAspectRatio="xMidYMid meet"
    aria-hidden="true"
    className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]"
  >
    <rect
      x="16"
      y="14"
      width={VIEW_W - 32}
      height={VIEW_H - 28}
      rx="10"
      strokeWidth="1"
      className="fill-surface stroke-hairline"
    />
    <g transform={`translate(0 ${DRAW_OFFSET})`}>{children}</g>
  </svg>
);

/** One sampled flight arc, over the delay distribution underneath it. */
const Flights = () => (
  <Frame>
    <line x1="34" y1="104" x2="148" y2="104" strokeWidth="1" className="stroke-hairline" />
    {[
      [38, 16],
      [60, 27],
      [82, 11],
      [104, 33],
      [126, 21]
    ].map(([x, h], i) => (
      <rect key={i} x={x} y={104 - h} width="12" height={h} rx="2.5" className="fill-surface-strong" />
    ))}
    <path
      d="M36 98 C 126 96, 200 78, 356 48"
      fill="none"
      strokeDasharray="6 7"
      strokeLinecap="round"
      strokeWidth="2"
      className="stroke-muted/70"
    />
    {[
      [104, 91],
      [174, 83],
      [244, 70],
      [304, 58]
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="3.5" className="fill-ink" />
    ))}
    <circle cx="356" cy="48" r="5.5" className="fill-brand" />
    <circle cx="356" cy="48" r="11" fill="none" strokeWidth="1.5" className="stroke-brand/35" />
  </Frame>
);

/** Pinned layers that come up on one command. */
const Stack = () => (
  <Frame>
    {[
      [148, 34, "fill-surface stroke-hairline"],
      [164, 60, "fill-surface-soft stroke-control-border"],
      [180, 86, "fill-ink stroke-ink"]
    ].map(([x, y, cls], i) => (
      <rect
        key={i}
        x={x as number}
        y={y as number}
        width="160"
        height="22"
        rx="6"
        strokeWidth="1.5"
        className={cls as string}
      />
    ))}
    <path d="M114 46 L114 96" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 6" className="stroke-hairline" />
    <circle cx="114" cy="46" r="4" className="fill-muted-soft" />
    <circle cx="114" cy="96" r="4" className="fill-success" />
  </Frame>
);

/** Sources fanning through one transform into a single store. */
const Graph = () => (
  <Frame>
    {[
      "M66 42 L156 68",
      "M66 68 L156 68",
      "M66 94 L156 68",
      "M156 68 L248 48",
      "M156 68 L248 88",
      "M248 48 L324 68",
      "M248 88 L324 68"
    ].map((d, i) => (
      <path key={i} d={d} fill="none" strokeWidth="1.5" className="stroke-control-border/70" />
    ))}
    {[
      [66, 42],
      [66, 68],
      [66, 94],
      [248, 48],
      [248, 88]
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="5.5" strokeWidth="1.75" className="fill-surface stroke-muted" />
    ))}
    <rect x="144" y="56" width="24" height="24" rx="6" className="fill-ink" />
    <circle cx="324" cy="68" r="11" className="fill-brand" />
  </Frame>
);

/** Keypoints inside the tracked box, at the moment the model calls a fall. */
const Pose = () => (
  <Frame>
    <rect
      x="152"
      y="24"
      width="106"
      height="84"
      rx="8"
      fill="none"
      strokeWidth="1.5"
      strokeDasharray="7 5"
      className="stroke-brand/70"
    />
    {[
      "M205 47 L205 84",
      "M188 60 L222 60",
      "M188 60 L172 76",
      "M222 60 L238 76",
      "M196 84 L216 84",
      "M196 84 L186 101",
      "M216 84 L228 101"
    ].map((d, i) => (
      <path key={i} d={d} fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-muted" />
    ))}
    {[
      [205, 47],
      [188, 60],
      [222, 60],
      [172, 76],
      [238, 76],
      [196, 84],
      [216, 84],
      [186, 101],
      [228, 101]
    ].map(([cx, cy], i) => (
      <circle key={i} cx={cx} cy={cy} r="3.25" className="fill-ink" />
    ))}
    <circle cx="205" cy="38" r="8" fill="none" strokeWidth="2" className="stroke-brand" />
  </Frame>
);

/** Two sides compared row by row, and only the differences moving between them. */
const Sync = () => (
  <Frame>
    {[54, 234].map((x) => (
      <rect
        key={x}
        x={x}
        y="30"
        width="112"
        height="72"
        rx="8"
        strokeWidth="1.5"
        className="fill-surface-soft stroke-hairline"
      />
    ))}
    {/* File rows. The third pair is the one that differs, so it is the pair the
        arrows are drawn between. */}
    {[42, 57, 72, 87].map((y, row) =>
      [66, 246].map((x) => (
        <rect
          key={`${x}-${y}`}
          x={x}
          y={y}
          width={row === 3 ? 58 : 88}
          height="7.5"
          rx="3.75"
          className={row === 2 ? "fill-ink" : "fill-surface-strong"}
        />
      ))
    )}
    <path d="M174 66 L226 66" strokeWidth="1.75" strokeLinecap="round" className="stroke-success" />
    <path
      d="M219 60 L226 66 L219 72"
      fill="none"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="stroke-success"
    />
    <path d="M226 84 L174 84" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="4 5" className="stroke-muted-soft" />
    <path
      d="M181 78 L174 84 L181 90"
      fill="none"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="stroke-muted-soft"
    />
  </Frame>
);

const COVERS = {
  flights: Flights,
  sync: Sync,
  stack: Stack,
  graph: Graph,
  pose: Pose
};

export type CoverName = keyof typeof COVERS;

export function ProjectCover({ name }: { name: CoverName }) {
  const Cover = COVERS[name];
  return <Cover />;
}
