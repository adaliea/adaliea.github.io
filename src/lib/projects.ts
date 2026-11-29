export type Link = { label: string; url: string };

export type Media = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** When set, the image is a video thumbnail that links here. */
  video?: string;
};

export type Project = {
  name: string;
  url?: string;
  role: string;
  years?: string;
  /** A short, checkable number: stars, downloads. */
  stat?: string;
  description: string;
  highlights?: string[];
  built?: string;
  links?: Link[];
  media?: Media[];
};

export const featured: Project = {
  name: "Better Lyrics",
  url: "https://betterlyrics.org/",
  role: "Maintainer",
  years: "2025 – now",
  stat: "1,000+ GitHub stars",
  description:
    "A browser extension that replaces YouTube Music’s lyrics with time-synced lyrics, translations and romanization.",
  highlights: [
    "Built and host the extension’s primary lyrics backend.",
    "Added word- and syllable-synced lyrics, so each word lights up as it’s sung.",
    "Second-largest contributor to the extension, with almost 600 commits.",
  ],
  built: "TypeScript, Cloudflare Workers, D1, R2",
  links: [
    { label: "Website", url: "https://betterlyrics.org/" },
    { label: "Extension source", url: "https://github.com/better-lyrics/better-lyrics" },
    { label: "Backend source", url: "https://github.com/better-lyrics/cf-api" },
  ],
};

export const robotics: Project[] = [
  {
    name: "Penn State Robot in 3 Days",
    url: "https://www.youtube.com/@PennStateRi3D/featured",
    role: "Programming lead",
    description:
      "When each year’s FIRST Robotics Competition game is announced, the team builds a competition-ready, 120-pound robot for it in three days.",
    links: [{ label: "YouTube channel", url: "https://www.youtube.com/@PennStateRi3D/featured" }],
    media: [
      {
        src: "/projects/ri3d.webp",
        width: 1280,
        height: 720,
        alt: "Penn State's Robot in 3 Days robot for the 2024 game, Crescendo",
        video: "https://www.youtube.com/watch?v=tpeo8EcOMhU",
      },
    ],
  },
  {
    name: "FRC Team 3476, Code Orange",
    role: "Programming lead",
    years: "2020 – 2023",
    description:
      "Wrote the robot code for my high school’s FIRST Robotics Competition team, including a robot that won its division at the World Championship.",
    links: [
      { label: "2023 code", url: "https://github.com/FRC3476/FRC-2023" },
      { label: "2023 results", url: "https://www.thebluealliance.com/team/3476/2023" },
      { label: "2022 code", url: "https://github.com/FRC3476/FRC-2022" },
      { label: "2022 results", url: "https://www.thebluealliance.com/team/3476/2022" },
      { label: "2020–21 code", url: "https://github.com/FRC3476/FRC-2020" },
      { label: "2021 results", url: "https://www.thebluealliance.com/team/3476/2021" },
    ],
    media: [
      {
        src: "/projects/frc-2023.webp",
        width: 1280,
        height: 720,
        alt: "Code Orange's 2023 robot, with a tall orange arm",
        video: "https://www.youtube.com/watch?v=CvMuQAEPYbs",
      },
      {
        src: "/projects/frc-2022.webp",
        width: 1280,
        height: 720,
        alt: "Code Orange's 2022 robot",
        video: "https://www.youtube.com/watch?v=sENzTtd2u-4",
      },
    ],
  },
  {
    name: "AutoBuilder",
    url: "https://github.com/adaliea/AutoBuilder",
    role: "Creator",
    years: "2021 – 2024",
    stat: "33 GitHub stars",
    description:
      "A desktop app for designing an FRC robot’s autonomous routines. It previews the exact path the robot will drive and uploads routines over NetworkTables, so you can test changes without redeploying code.",
    built: "Java, libGDX",
    links: [
      { label: "Source", url: "https://github.com/adaliea/AutoBuilder" },
      { label: "Robot-side library", url: "https://github.com/adaliea/AutoBuilder-RobotSide" },
    ],
    media: [
      {
        src: "/projects/autobuilder.webp",
        width: 1184,
        height: 751,
        alt: "AutoBuilder: a field map with a robot path drawn on it, next to a script editor",
      },
    ],
  },
];

export const minecraft: Project[] = [
  {
    name: "Client Side Noteblocks",
    url: "https://modrinth.com/mod/clientsidenoteblocks",
    role: "Creator",
    years: "2021 – now",
    stat: "500,000+ downloads",
    description:
      "A mod that removes the delay when you play note blocks on a server, by playing the sound as soon as you click instead of waiting for the server.",
    links: [
      { label: "Modrinth", url: "https://modrinth.com/mod/clientsidenoteblocks" },
      {
        label: "CurseForge",
        url: "https://www.curseforge.com/minecraft/mc-mods/client-side-noteblocks",
      },
      { label: "Source", url: "https://github.com/adaliea/ClientSideNoteblocks" },
    ],
  },
  {
    name: "Modflared",
    url: "https://github.com/HttpRafa/modflared",
    role: "Contributor",
    stat: "135 GitHub stars",
    description:
      "Connects Minecraft to servers behind Cloudflare Tunnels, without installing cloudflared separately.",
  },
  {
    name: "To Do List",
    url: "https://www.spigotmc.org/resources/to-do-list.94596/",
    role: "Creator",
    description: "A Spigot plugin that keeps a shared to-do list on a Minecraft server.",
  },
  {
    name: "Quick Report",
    url: "https://hypixel.net/threads/forge-1-8-9-quickreport-a-mod-for-quickly-reporting-cheaters-on-hypixel.3428305/",
    role: "Creator",
    description: "A Forge mod that makes reporting obvious cheaters on Hypixel faster.",
  },
];

export const other: Project[] = [
  {
    name: "This website",
    url: "https://github.com/adaliea/adaliea.github.io",
    role: "Creator",
    description: "Next.js on Cloudflare Workers, with a reading log backed by my own books API.",
    links: [{ label: "Books API", url: "https://github.com/adaliea/Workers-Books-Api" }],
  },
  {
    name: "WeCode",
    url: "https://github.com/adaliea/ai-coding-tutor",
    role: "Contributor",
    description: "A website that uses LLMs to help people learn to code.",
  },
  {
    name: "Fantasy FIRST Slack bot",
    url: "https://github.com/varun7654/FantasyFirstSlackBot",
    role: "Creator",
    description:
      "A Slack bot for running Fantasy FIRST games, using live data from The Blue Alliance.",
  },
  {
    name: "Replay Mod",
    url: "https://github.com/DaCubeKing/ReplayMod",
    role: "Contributor",
    description: "Work on a fork of the Minecraft Replay Mod.",
  },
];
