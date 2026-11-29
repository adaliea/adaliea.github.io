import type { CSSProperties } from "react";
import type { Shot } from "@/lib/games";
import styles from "./page.module.css";

type Point = [number, number];

/**
 * A handwritten note above or below a screenshot. `x` is where the note is pinned along the
 * photo (0–1 of its width); `to` is the point the arrow points at, as fractions of the photo.
 */
export type Note = { text: string; side: "above" | "below"; x: number; to: Point };

/**
 * A screenshot taped onto the page with pen notes around it. Notes live in a band above and
 * below the photo. The bands are sized in percent of the figure's width (as CSS padding is), so
 * the arrow layer can use one undistorted coordinate system at any size.
 */
export function TapedShot({
  shot,
  notes,
  tilt,
  numbered,
}: {
  shot: Shot;
  notes: Note[];
  tilt: number;
  /** On small screens notes become a list under the photo, with matching numbers on it. */
  numbered: boolean;
}) {
  const phone = shot.orientation === "phone";
  const cropHeight = Math.min(shot.cropHeight ?? shot.height, shot.height);
  const ratio = cropHeight / shot.width;
  const band = phone ? 0.24 : 0.075;
  // Phone screens sit side by side, so they all get both bands to stay lined up.
  const pad = {
    top: phone || notes.some((note) => note.side === "above") ? band : 0.02,
    bottom: phone || notes.some((note) => note.side === "below") ? band : 0.02,
  };
  const viewW = 100;
  const photoH = 100 * ratio;
  const viewH = 100 * (pad.top + pad.bottom) + photoH;
  const toView = ([x, y]: Point): Point => [x * 100, 100 * pad.top + y * photoH];
  // Arrows start a little past the middle of the note band, just under or over the writing.
  const pinned = (note: Note): Point =>
    note.side === "above"
      ? [note.x * 100, 100 * pad.top * 0.58]
      : [note.x * 100, viewH - 100 * pad.bottom * 0.58];

  const style = {
    "--pad-top": `${pad.top * 100}%`,
    "--pad-bottom": `${pad.bottom * 100}%`,
    "--tilt": `${tilt}deg`,
  } as CSSProperties;

  return (
    <figure className={`${styles.figure} ${phone ? styles.figurePhone : styles.figureWide}`}>
      <div className={styles.stage} style={style}>
        <div className={styles.photo} style={{ aspectRatio: `${shot.width} / ${cropHeight}` }}>
          {/* biome-ignore lint/performance/noImgElement: Static screenshot; images are unoptimized on this site. */}
          <img
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            loading="lazy"
            decoding="async"
          />
          {numbered &&
            notes.map((note, i) => (
              <span
                key={note.text}
                className={styles.marker}
                aria-hidden="true"
                style={{ left: `${note.to[0] * 100}%`, top: `${note.to[1] * 100}%` }}
              >
                {i + 1}
              </span>
            ))}
        </div>

        <svg
          className={styles.arrows}
          viewBox={`0 0 ${viewW} ${viewH}`}
          preserveAspectRatio="none"
          aria-hidden="true"
          focusable="false"
        >
          {notes.map((note, i) => {
            const d = arrowPath(pinned(note), toView(note.to), i % 2 === 0 ? 1 : -1);
            return (
              <g key={note.text}>
                <path d={d} className={styles.arrowHalo} />
                <path d={d} className={styles.arrowInk} />
              </g>
            );
          })}
        </svg>

        {notes.map((note) => (
          <span
            key={note.text}
            className={styles.note}
            data-side={note.side}
            data-edge={note.x < 0.2 ? "start" : note.x > 0.8 ? "end" : undefined}
            aria-hidden="true"
            style={{
              left: `${note.x * 100}%`,
              top: note.side === "above" ? 0 : undefined,
              bottom: note.side === "below" ? 0 : undefined,
              height: note.side === "above" ? "var(--pad-top)" : "var(--pad-bottom)",
            }}
          >
            <span>{note.text}</span>
          </span>
        ))}
      </div>

      {notes.length > 0 && (
        <figcaption className={`${styles.noteList} ${numbered ? "" : styles.noteListPlain}`}>
          <span className={styles.visuallyHidden}>Notes on the screenshot: </span>
          <ol>
            {notes.map((note) => (
              <li key={note.text}>{note.text}</li>
            ))}
          </ol>
        </figcaption>
      )}
    </figure>
  );
}

/** A slightly bowed pen stroke from `from` to `to`, with an open arrowhead at `to`. */
function arrowPath(from: Point, to: Point, bend: number) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const length = Math.hypot(dx, dy) || 1;
  const cx = x1 + dx / 2 - dy * 0.18 * bend;
  const cy = y1 + dy / 2 + dx * 0.18 * bend;
  const angle = Math.atan2(y2 - cy, x2 - cx);
  const head = Math.min(2.4, length * 0.35);
  const spread = 0.5;
  const h1: Point = [x2 - head * Math.cos(angle - spread), y2 - head * Math.sin(angle - spread)];
  const h2: Point = [
    x2 - head * 1.1 * Math.cos(angle + spread),
    y2 - head * 1.1 * Math.sin(angle + spread),
  ];
  const f = (n: number) => n.toFixed(2);
  return `M${f(x1)} ${f(y1)} Q${f(cx)} ${f(cy)} ${f(x2)} ${f(y2)} M${f(h1[0])} ${f(h1[1])} L${f(x2)} ${f(y2)} L${f(h2[0])} ${f(h2[1])}`;
}
