"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { games, sectionId } from "@/lib/games";
import styles from "./page.module.css";

/** Spine titles are shorter than the full names so they still fit once the shelf shrinks. */
type Spine = { title: string; short?: string; subtitle?: string; height: number; width: number };
const spines: Record<string, Spine> = {
  flip7: { title: "Flip 7", subtitle: "Scorekeeper", height: 228, width: 78 },
  impostor: { title: "Impostor", height: 250, width: 70 },
  driving: {
    title: "Self-Driving",
    short: "Driving",
    subtitle: "Playground",
    height: 244,
    width: 92,
  },
  rust: { title: "Rust", subtitle: "Playground", height: 216, width: 80 },
  jetlag: { title: "Jet Lag", subtitle: "Hide + Seek", height: 236, width: 84 },
};

/**
 * The shelf sticks to the top of the window. It's taller than the bar it collapses into and
 * sticks at a negative offset, so the first part of the scroll is spent shrinking the books
 * (`--p` goes from 0 to 1) instead of moving the page under a fixed bar.
 */
export function GameShelf() {
  const shelf = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const element = shelf.current;
    if (!element) return;
    let travel = 1;
    let frame = 0;
    const measure = () => {
      const compact = Number.parseFloat(getComputedStyle(element).getPropertyValue("--compact"));
      travel = Math.max(1, element.offsetHeight - compact);
    };
    const update = () => {
      frame = 0;
      const progress = Math.min(1, Math.max(0, -element.getBoundingClientRect().top / travel));
      element.style.setProperty("--p", progress.toFixed(3));
      element.dataset.compact = progress > 0.98 ? "true" : "false";
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const resize = () => {
      measure();
      schedule();
    };
    measure();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    };
  }, []);

  // The game whose section crosses a line a little above the middle of the window is "open".
  useEffect(() => {
    const sections = games
      .map((game) => document.getElementById(sectionId(game.slug)))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-38% 0px -60% 0px" },
    );
    for (const section of sections) observer.observe(section);
    // Above the first game, nothing is open.
    const onScroll = () => {
      const first = sections[0];
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.38) setActive(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav ref={shelf} className={styles.shelf} aria-label="Games" data-compact="false">
      <div className={styles.shelfInner}>
        <ul className={styles.books}>
          {games.map((game) => {
            const spine = spines[game.slug];
            const id = sectionId(game.slug);
            const current = active === id;
            return (
              <li key={game.slug}>
                <a
                  href={`#${id}`}
                  className={styles.book}
                  aria-current={current ? "true" : undefined}
                  style={
                    {
                      "--book-bg": game.colors.bg,
                      "--book-ink": game.colors.ink,
                      "--book-accent": game.colors.accent,
                      "--hb": spine.height,
                      "--wb": spine.width,
                    } as CSSProperties
                  }
                >
                  <span className={styles.visuallyHidden}>{game.name}</span>
                  <span className={styles.bookTape} aria-hidden="true" />
                  <span className={styles.bookLabel} aria-hidden="true">
                    <span
                      className={styles.bookTitle}
                      data-short={spine.short ? "true" : undefined}
                    >
                      {spine.title}
                    </span>
                    {spine.short && <span className={styles.bookShort}>{spine.short}</span>}
                    {spine.subtitle && (
                      <span className={styles.bookSubtitle}>{spine.subtitle}</span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
        <p className={styles.shelfHint} aria-hidden="true">
          <svg
            viewBox="0 0 60 30"
            className={styles.hintArrow}
            aria-hidden="true"
            focusable="false"
          >
            <path d="M58 6 Q34 2 8 20 M8 20 L18 19 M8 20 L11 11" />
          </svg>
          pick a book, or keep scrolling
        </p>
        <p className={styles.nowReading} aria-hidden="true">
          {games.find((game) => sectionId(game.slug) === active)?.name}
        </p>
      </div>
    </nav>
  );
}
