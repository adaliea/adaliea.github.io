"use client";

import "@braccato/core/styles/variables.css";
import "@braccato/core/styles/lyrics.css";
import "@braccato/core/styles/instrumental.css";
import type { Lyric, LyricPart, LyricsRenderer } from "@braccato/core";
import { useEffect, useRef, useState } from "react";
import styles from "./page.module.css";

/**
 * A few lines written for this demo, timed by hand. Each syllable is [text, beats]; the text
 * carries its own spacing, because the renderer joins parts verbatim and a trailing space ends a
 * word.
 */
type Syllable = [text: string, beats: number];
type Bar = {
  syllables: Syllable[];
  echo?: Syllable[];
  romanization?: string;
  translation?: string;
};

const BEAT_MS = 420;
const LEAD_IN_MS = 1200;

const song: Bar[] = [
  {
    syllables: [
      ["Ev", 0.5],
      ["ery ", 0.5],
      ["word ", 1],
      ["lights ", 1],
      ["up ", 1],
      ["on ", 0.5],
      ["time", 2.5],
    ],
  },
  {
    syllables: [
      ["syl", 0.5],
      ["la", 0.5],
      ["ble ", 0.5],
      ["by ", 0.5],
      ["syl", 0.5],
      ["la", 0.5],
      ["ble", 1],
    ],
    echo: [
      ["line ", 0.75],
      ["by ", 0.5],
      ["line", 1.25],
    ],
  },
  {
    syllables: [
      ["노", 0.75],
      ["래", 0.75],
      ["가 ", 1],
      ["끝", 0.75],
      ["나", 0.75],
      ["도", 2],
    ],
    romanization: "noraega kkeunnado",
    translation: "even when the song is over",
  },
  {
    syllables: [
      ["I'll ", 0.5],
      ["still ", 1],
      ["know ", 1],
      ["ev", 0.5],
      ["ery ", 0.5],
      ["line", 3],
    ],
  },
];

function layParts(syllables: Syllable[], startMs: number, isBackground = false) {
  let at = startMs;
  const parts: LyricPart[] = syllables.map(([words, beats]) => {
    const part: LyricPart = { startTimeMs: at, durationMs: beats * BEAT_MS, words };
    if (isBackground) part.isBackground = true;
    at += beats * BEAT_MS;
    return part;
  });
  return { parts, endMs: at };
}

function buildLyrics() {
  const lyrics: Lyric[] = [];
  let at = LEAD_IN_MS;
  for (const bar of song) {
    const { parts, endMs } = layParts(bar.syllables, at);
    if (bar.echo) {
      // The echo answers the line, starting on its last beats.
      const echo = layParts(bar.echo, endMs - BEAT_MS, true);
      parts.push(...echo.parts);
    }
    const end = Math.max(...parts.map((part) => part.startTimeMs + part.durationMs));
    lyrics.push({
      startTimeMs: at,
      durationMs: end - at,
      words: bar.syllables.map(([text]) => text).join(""),
      parts,
    });
    at = end + BEAT_MS;
  }
  return { lyrics, lengthMs: at + 1600 };
}

const theme = `
/* blyrics-target-scroll-pos-ratio = 0.42; */
.blyrics-container {
  --blyrics-font-family: "Noto Sans Variable", system-ui, sans-serif;
  --blyrics-font-size: clamp(1.35rem, 2.6vw, 1.9rem);
  --blyrics-padding: 1rem;
  --blyrics-lyric-active-color: #ffffff;
  --blyrics-lyric-inactive-color: rgb(255 255 255 / 0.32);
  --blyrics-glow-color: rgb(245 169 184 / 0.55);
  --blyrics-translated-font-size: 0.6em;
  --blyrics-translated-font-weight: 500;
  padding-top: var(--blyrics-padding-top, 2rem);
  padding-inline: clamp(1rem, 3vw, 1.75rem);
}
`;

/** The real Better Lyrics renderer, played on a loop by a clock instead of a song. */
export function LyricsDemo() {
  const frame = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [ready, setReady] = useState(false);
  const playingRef = useRef(playing);
  playingRef.current = playing;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(false);
  }, []);

  useEffect(() => {
    const container = frame.current;
    if (!container) return;
    let cancelled = false;
    let raf = 0;
    let visible = true;
    let view: (HTMLElement & { currentTime: number; playing: boolean }) | null = null;
    const { lyrics, lengthMs } = buildLyrics();
    // Start partway into the first line so there's something lit even before it plays.
    let songMs = LEAD_IN_MS + BEAT_MS * 2.5;
    let last = performance.now();

    const tick = (now: number) => {
      const running = playingRef.current && visible;
      if (running) songMs = (songMs + (now - last)) % lengthMs;
      last = now;
      if (view) {
        view.playing = running;
        view.currentTime = songMs / 1000;
      }
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    observer.observe(container);

    Promise.all([import("@braccato/core"), import("@braccato/core/element")]).then(([core]) => {
      if (cancelled) return;
      const element = document.createElement("braccato-lyrics") as NonNullable<typeof view> & {
        lyrics: Lyric[];
        theme: string;
        host: { getScrollElement: () => HTMLElement };
        renderer: LyricsRenderer | null;
      };
      element.host = { getScrollElement: () => container };
      element.theme = theme;
      // Like the extension, hang romanizations and translations on lines once they're built.
      element.addEventListener("braccato:lyrics-loaded", () => {
        const renderer = element.renderer;
        if (!renderer) return;
        renderer.lines.forEach((line, index) => {
          const bar = song[index];
          if (!bar || !line.lyricElement) return;
          if (bar.romanization)
            core.injectRomanization(document, line.lyricElement, line, bar.romanization);
          if (bar.translation)
            core.injectTranslation(document, line.lyricElement, bar.translation, "en");
        });
        renderer.scheduleLyricPositionUpdate(
          () => true,
          () => {},
        );
      });
      element.lyrics = lyrics;
      container.append(element);
      view = element;
      setReady(true);
      raf = requestAnimationFrame(tick);
    });

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      observer.disconnect();
      view?.remove();
    };
  }, []);

  return (
    <figure className={styles.lyricsDemo}>
      <div className={styles.lyricsFrame} data-ready={ready} aria-hidden="true">
        <div ref={frame} className={styles.lyricsScroller} />
      </div>
      <figcaption className={styles.lyricsCaption}>
        <span>The Better Lyrics renderer, running live</span>
        <button type="button" className={styles.lyricsToggle} onClick={() => setPlaying(!playing)}>
          {playing ? "Pause" : "Play"}
        </button>
      </figcaption>
    </figure>
  );
}
