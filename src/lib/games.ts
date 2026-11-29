export type Game = {
  slug: string;
  name: string;
  /** One sentence: what it is, from a player's point of view. */
  tagline: string;
  /** A short paragraph with the specifics. */
  description: string;
  url: string;
  /** Display form of the URL, without the protocol. */
  host: string;
  /** Who plays and how. */
  players: string;
  /** What a session looks like. */
  kind: "Party game" | "Scorekeeper" | "Coding sandbox" | "Map";
  built: string[];
  /** Public source code, when the repository is public. */
  source?: string;
  extra?: { label: string; url: string };
  /** Brand colors pulled from the game's own UI. */
  colors: { bg: string; ink: string; accent: string };
  /** One wide screenshot, or a row of phone screens. */
  shots: Shot[];
  year: number;
};

export type Shot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  orientation: "phone" | "wide";
  /** Show only this many pixels from the top (for tall phone screens). */
  cropHeight?: number;
};

export const games: Game[] = [
  {
    slug: "flip7",
    name: "Flip 7 Scorekeeper",
    tagline: "Everyone taps the cards in front of them and the table keeps score on every phone.",
    description:
      "A shared scoresheet for Flip 7 game nights. Each player picks their number cards, bonuses and ×2 on their own phone, busts score zero, a Flip 7 adds 15, and totals carry across rounds until someone hits 200. The host can fix cards, add players without phones and undo a round.",
    url: "https://flip7.adalie.me",
    host: "flip7.adalie.me",
    players: "2+ players, one phone each",
    kind: "Scorekeeper",
    built: ["React", "Durable Objects", "WebSockets"],
    colors: { bg: "#13241f", ink: "#f4ecd8", accent: "#f2b33d" },
    shots: [
      {
        src: "/games/flip7-lobby.webp",
        width: 860,
        height: 1864,
        alt: "The host's phone in round 1: number cards 3, 8 and 11 and a +4 bonus picked, with a live score of 26 for the round",
        orientation: "phone",
      },
      {
        src: "/games/flip7-cards.webp",
        width: 860,
        height: 1864,
        alt: "A player's phone in round 2 with a ×2 card picked and the score worked out as 31 × 2 + 6 bonus = 68",
        orientation: "phone",
      },
      {
        src: "/games/flip7-scores.webp",
        width: 860,
        height: 1864,
        alt: "The scoreboard after two rounds, with progress bars toward 200 and a table of each round's scores",
        orientation: "phone",
      },
    ],
    year: 2026,
  },
  {
    slug: "impostor",
    name: "Impostor",
    tagline: "Everyone knows the secret word except one of you.",
    description:
      "A party game for 4 to 12 people in the same room. The host deals roles to everyone's phone, the impostor only sees the category, and the group goes around giving one-word clues before voting someone out. Rooms remember who played, so the same group can come back later.",
    url: "https://imposter.dacubeking.com",
    host: "imposter.dacubeking.com",
    players: "4–12 players in the same room",
    kind: "Party game",
    built: ["Next.js", "Durable Objects", "D1"],
    colors: { bg: "#2b3bd1", ink: "#f6f7ff", accent: "#ff3d86" },
    shots: [
      {
        src: "/games/impostor-lobby.webp",
        width: 860,
        height: 1864,
        alt: "The host's lobby with a QR code, the room code, five players and the game settings",
        orientation: "phone",
      },
      {
        src: "/games/impostor-word.webp",
        width: 860,
        height: 1864,
        alt: "A regular player's card: not the imposter, category Animals, the word is butterfly",
        orientation: "phone",
      },
      {
        src: "/games/impostor-impostor.webp",
        width: 860,
        height: 1864,
        alt: "The impostor's pink card: category Animals, three question marks and a reminder to blend in",
        orientation: "phone",
      },
    ],
    year: 2026,
  },
  {
    slug: "driving",
    name: "Self-Driving Playground",
    tagline: "Write the autopilot for a car on a busy highway and watch it drive.",
    description:
      "Edit TypeScript autopilot code and the simulator reruns it with noisy sensors, traffic and imperfect steering. Tune PID controllers with live telemetry, then race your car against everyone else's in a shared room. It started as a talk on control systems.",
    url: "https://driving.adalie.me/playground",
    host: "driving.adalie.me",
    players: "Solo, or race a room of friends",
    kind: "Coding sandbox",
    built: ["TypeScript", "Monaco", "Durable Objects"],
    source: "https://github.com/adaliea/self-driving-playground",
    extra: { label: "Presentation", url: "https://driving.adalie.me/presentation" },
    colors: { bg: "#0d1413", ink: "#e6f2ef", accent: "#5eead4" },
    shots: [
      {
        src: "/games/driving.webp",
        width: 1440,
        height: 900,
        alt: "Self-Driving Playground: autopilot code on the left, a top-down highway with cars and live telemetry on the right",
        orientation: "wide",
      },
    ],
    year: 2026,
  },
  {
    slug: "rust",
    name: "Rust Playground",
    tagline: "Write, compile and run Rust without leaving the browser.",
    description:
      "The real Rust compiler, compiled to WebAssembly, runs on your own machine, with rust-analyzer for autocomplete and hover. Projects can have several files and data files, tests run with one shortcut, and nothing is sent to a server. It grew out of Type Lab, a live workshop for a type systems talk.",
    url: "https://rust-playground.adalie.me",
    host: "rust-playground.adalie.me",
    players: "Solo, desktop Chrome or Edge",
    kind: "Coding sandbox",
    built: ["rustc.wasm", "rust-analyzer", "Monaco"],
    extra: { label: "Type Lab workshop", url: "https://types.adalie.me" },
    colors: { bg: "#18171c", ink: "#ececf1", accent: "#f0628f" },
    shots: [
      {
        src: "/games/rust.webp",
        width: 1440,
        height: 900,
        alt: "Rust Playground editor with a file list, main.rs open, and Run and Test buttons",
        orientation: "wide",
      },
    ],
    year: 2026,
  },
  {
    slug: "jetlag",
    name: "Jet Lag: Hide + Seek",
    tagline: "Transit maps and local rules for playing Hide + Seek at home.",
    description:
      "Home-game maps for Los Angeles and State College: every hiding station, its zone, the game border and the local rules. They install to your phone and work offline, so seekers aren't stuck without signal.",
    url: "https://jetlag.adalie.me",
    host: "jetlag.adalie.me",
    players: "Teams of hiders and seekers",
    kind: "Map",
    built: ["Leaflet", "GTFS", "Python"],
    source: "https://github.com/adaliea/jetlag",
    colors: { bg: "#1b2433", ink: "#f2f4f8", accent: "#f4c95d" },
    shots: [
      {
        src: "/games/jetlag-la.webp",
        width: 1440,
        height: 900,
        alt: "Los Angeles Hide + Seek map with Metro lines, hiding stations and a red game border",
        orientation: "wide",
      },
    ],
    year: 2026,
  },
];

/** The id of a game's section on the games page. */
export const sectionId = (slug: string) => `game-${slug}`;
