import styles from "./Portfolio.module.css";

// The paths trace the letter shapes at the reference line-box sizes.
// The mask extends beyond each line box to include the italic descender.
const firstNameStroke = [
  { path: "M66 39C71 24 58 17 42 17 23 17 13 24 14 38s15 15 29 21c18 6 27 14 26 26S52 98 40 98 15 91 14 77", width: 24, start: 0, duration: 98 },
  { path: "M137 49C130 32 109 32 99 46 88 58 89 80 97 90c10 12 35 13 44-2 7-11 4-30-4-39", width: 25, start: 83, duration: 71 },
  { path: "M170 36v61", width: 24, start: 144, duration: 43 },
  { path: "M174 63c7-23 13-27 24-27 14 0 17 12 17 30v31", width: 24, start: 167, duration: 59 },
  { path: "M219 63c7-21 17-27 26-27 12 0 15 14 15 30v31", width: 24, start: 211, duration: 57 },
  { path: "M286 36v61", width: 24, start: 249, duration: 38 },
  { path: "M291 63c8-24 17-28 27-27 14 1 17 13 17 29v32", width: 24, start: 270, duration: 63 },
  { path: "M360 54c2-12 14-18 25-18 16 0 23 8 23 21v41", width: 24, start: 314, duration: 53 },
  { path: "M405 60c-9 9-33 8-43 17-11 10-2 24 11 23 18-1 26-12 35-25", width: 24, start: 353, duration: 52 },
  { path: "M443 21c-1 9-5 14-5 22v38c0 16 9 21 24 13", width: 24, start: 388, duration: 48 },
  { path: "M422 39h40", width: 18, start: 427, duration: 24 },
  { path: "M481 9v89", width: 24, start: 419, duration: 43 },
  { path: "M485 62c7-20 18-27 30-26 12 1 14 13 14 30v31", width: 24, start: 451, duration: 55 },
];

const aBowl = "M203 56c-2-14-12-15-22-10-17 9-30 33-30 55 0 19 11 23 24 11 16-16 28-39 35-64";
const aTail = "M209 49l-16 55c-5 18 11 23 23-9";

const lastNameStroke = [
  { path: "M77 39c6-18 0-29-16-29-21 0-43 25-47 59-5 33 3 53 24 53 15 0 22-13 29-29", width: 15, start: 482, duration: 86 },
  { path: "M88 14c9 0 16-2 22-7L80 119", width: 14, start: 551, duration: 45 },
  { path: "M88 83c13-23 31-39 41-36 13 3-8 39-10 58-2 22 15 21 26-10", width: 15, start: 573, duration: 58 },
  { path: aBowl, width: 14, start: 622, duration: 58 },
  { path: aTail, width: 15, start: 656, duration: 45 },
  { path: "M246 25l-20 77c-6 23 10 27 25-7", width: 15, start: 687, duration: 48 },
  { path: "M285 25l-20 77c-6 23 10 27 25-7", width: 15, start: 722, duration: 42 },
  { path: "M224 45h77", width: 8, start: 753, duration: 27 },
  { path: aBowl, offset: 149, width: 14, start: 757, duration: 50 },
  { path: aTail, offset: 149, width: 15, start: 789, duration: 39 },
  { path: "M368 70c10-22 22-29 26-22 6 7-7 34-14 71", width: 14, start: 800, duration: 42 },
  { path: "M384 95c7-25 25-54 37-48 7 2 3 10 2 11", width: 15, start: 828, duration: 38 },
  { path: aBowl, offset: 273, width: 14, start: 856, duration: 50 },
  { path: aTail, offset: 273, width: 15, start: 886, duration: 35 },
  { path: "M494 70c10-24 25-31 25-18 0 16-11 38-16 68-4 25-15 38-25 34-3-1-3-5-3-8", width: 15, start: 906, duration: 58 },
  { path: "M523 20l1-4", width: 16, start: 957, duration: 20 },
];

export const surnameInkStart = lastNameStroke[0].start;

function InkMask({ id, width, height, strokes, finish }) {
  return (
    <mask id={id} maskContentUnits="objectBoundingBox" x="-.1" y="-.2" width="1.2" height="1.5">
      <g transform={`scale(${1 / width} ${1 / height})`} fill="none" stroke="white" strokeLinecap="round" strokeLinejoin="round">
        {strokes.map((stroke) => (
          <path
            key={stroke.start}
            className={styles.penStroke}
            d={stroke.path}
            pathLength="1"
            strokeWidth={stroke.width}
            transform={stroke.offset ? `translate(${stroke.offset} 0)` : undefined}
            style={{ "--ink-start": `${stroke.start}ms`, "--ink-duration": `${stroke.duration}ms` }}
          />
        ))}
      </g>
      <rect
        className={styles.inkFinish}
        x="-.1"
        y="-.2"
        width="1.2"
        height="1.5"
        fill="white"
        style={{ "--ink-start": `${finish}ms` }}
      />
    </mask>
  );
}

export default function HeroWriting() {
  return (
    <svg aria-hidden="true" className={styles.writingMasks} width="0" height="0" focusable="false">
      <defs>
        <InkMask id="hero-first-ink" width={540} height={117} strokes={firstNameStroke} finish={506} />
        <InkMask id="hero-last-ink" width={528} height={142} strokes={lastNameStroke} finish={977} />
      </defs>
    </svg>
  );
}
