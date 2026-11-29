import type { Metadata } from "next";
import Link from "next/link";
import { type Game, games, sectionId } from "@/lib/games";
import { caveat, notebookIndie } from "./fonts";
import { GameShelf } from "./game-shelf";
import styles from "./page.module.css";
import { type Note, TapedShot } from "./taped-shot";

export const metadata: Metadata = {
  title: "Games",
  description:
    "Little games and playgrounds by Adalie: a Flip 7 scorekeeper, an Impostor party game, a self-driving car playground, a Rust playground and Jet Lag Hide + Seek maps.",
  alternates: { canonical: "/games" },
};

/** Pen notes for each screenshot, keyed by image path. */
const notes: Record<string, Note[]> = {
  "/games/flip7-lobby.webp": [
    { text: "tap the cards in front of you", side: "above", x: 0.5, to: [0.4, 0.21] },
  ],
  "/games/flip7-cards.webp": [
    { text: "×2 doubles your number cards", side: "above", x: 0.5, to: [0.86, 0.29] },
  ],
  "/games/flip7-scores.webp": [
    { text: "totals carry over until someone hits 200", side: "above", x: 0.5, to: [0.86, 0.265] },
  ],
  "/games/impostor-lobby.webp": [
    { text: "friends scan this to join", side: "above", x: 0.5, to: [0.24, 0.16] },
  ],
  "/games/impostor-word.webp": [
    { text: "everyone else gets the word", side: "below", x: 0.5, to: [0.46, 0.5] },
  ],
  "/games/impostor-impostor.webp": [
    { text: "the impostor only gets the category", side: "above", x: 0.5, to: [0.14, 0.255] },
  ],
  "/games/driving.webp": [
    { text: "your autopilot code", side: "above", x: 0.16, to: [0.2, 0.1] },
    { text: "the car you're driving", side: "above", x: 0.62, to: [0.745, 0.52] },
    { text: "live PID telemetry", side: "below", x: 0.62, to: [0.76, 0.86] },
  ],
  "/games/rust.webp": [
    { text: "projects can have several files", side: "above", x: 0.12, to: [0.07, 0.16] },
    { text: "nothing leaves your machine", side: "above", x: 0.72, to: [0.8, 0.03] },
    {
      text: "Run compiles with the real rustc, in WebAssembly",
      side: "below",
      x: 0.36,
      to: [0.235, 0.72],
    },
  ],
  "/games/jetlag-la.webp": [
    { text: "the red line is the game border", side: "above", x: 0.55, to: [0.625, 0.23] },
    { text: "blue dots are the hiding stations", side: "above", x: 0.88, to: [0.922, 0.286] },
    { text: "look up any station", side: "below", x: 0.2, to: [0.11, 0.62] },
  ],
};

const verbs: Record<Game["kind"], string> = {
  "Party game": "Play at",
  Scorekeeper: "Keep score at",
  "Coding sandbox": "Try it at",
  Map: "Open the maps at",
};

const phoneTilts = [-1.4, 0.9, -0.6];

export default function GamesPage() {
  return (
    <div className={`${styles.paper} ${caveat.variable} ${notebookIndie.variable}`}>
      <header className={styles.intro}>
        <h1 className={styles.title}>
          <span className={styles.titleMark}>Little games I made</span>
        </h1>
        <p className={styles.lede}>
          Things I built for game nights and for talks. They all run in the browser, and the party
          ones want everyone in the same room with their phones out.
        </p>
      </header>

      <GameShelf />

      <div className={styles.entries}>
        {games.map((game, index) => (
          <Entry key={game.slug} game={game} index={index} />
        ))}
      </div>

      <p className={styles.signoff}>
        Bigger things, like robot code and Minecraft mods, are on my{" "}
        <Link href="/projects">projects page</Link>.
      </p>
    </div>
  );
}

function Entry({ game, index }: { game: Game; index: number }) {
  const phones = game.shots.every((shot) => shot.orientation === "phone");
  return (
    <section
      id={sectionId(game.slug)}
      className={styles.entry}
      data-highlight={index % 2 === 0 ? "pink" : "blue"}
      aria-labelledby={`${sectionId(game.slug)}-name`}
    >
      <div className={styles.entryText}>
        <div className={styles.entryLead}>
          <h2 id={`${sectionId(game.slug)}-name`} className={styles.gameName}>
            <span className={styles.nameMark}>{game.name}</span>
          </h2>
          <p className={styles.tagline}>{game.tagline}</p>
        </div>
        <div className={styles.entryBody}>
          <p className={styles.description}>{game.description}</p>
          <dl className={styles.facts}>
            <div>
              <dt>who</dt>
              <dd>{game.players}</dd>
            </div>
            <div>
              <dt>made with</dt>
              <dd>{game.built.join(", ")}</dd>
            </div>
          </dl>
          <p className={styles.play}>
            <a href={game.url} className={styles.playLink}>
              {verbs[game.kind]} {game.host}
            </a>
          </p>
          {(game.source || game.extra) && (
            <p className={styles.secondary}>
              {game.extra && <a href={game.extra.url}>{game.extra.label}</a>}
              {game.source && <a href={game.source}>Source code</a>}
            </p>
          )}
        </div>
      </div>

      <div className={phones ? styles.phoneRow : styles.wideShot}>
        {game.shots.map((shot, i) => (
          <TapedShot
            key={shot.src}
            shot={shot}
            notes={notes[shot.src] ?? []}
            tilt={phones ? phoneTilts[i % phoneTilts.length] : index % 2 === 0 ? -0.5 : 0.5}
            numbered={!phones}
          />
        ))}
      </div>
    </section>
  );
}
