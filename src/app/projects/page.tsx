import type { Metadata } from "next";
import Link from "next/link";
import { games, sectionId } from "@/lib/games";
import { featured, type Media, minecraft, other, type Project, robotics } from "@/lib/projects";
import { LyricsDemo } from "./lyrics-demo";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "My Programming Projects",
  description:
    "Software projects by Adalie Ahuja: Better Lyrics for YouTube Music, browser games and coding playgrounds, robot code, and Minecraft mods.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <article className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>My Programming Projects</h1>
        <span className={styles.flag} aria-hidden="true" />
        <p className={styles.lede}>
          I’ve been programming for over a decade, starting with games{" "}
          <a href="https://scratch.mit.edu/users/vxa1527/">on Scratch</a>. These days I build web
          apps on Cloudflare Workers, help maintain Better Lyrics, and write code for robots.
        </p>
        <p className={styles.profiles}>
          <a href="https://github.com/adaliea">GitHub</a>
          <a href="/resume">Résumé</a>
          <a href="https://www.linkedin.com/in/adaliea">LinkedIn</a>
        </p>
      </header>

      <section className={styles.featured} aria-labelledby="featured-name">
        <div className={styles.featuredText}>
          <Meta project={featured} />
          <h2 id="featured-name" className={styles.featuredName}>
            <a href={featured.url}>{featured.name}</a>
          </h2>
          <Body project={featured} />
        </div>
        <LyricsDemo />
      </section>

      <section className={styles.section} aria-labelledby="games">
        <div className={styles.sectionHead}>
          <h2 id="games" className={styles.sectionTitle}>
            Games and playgrounds
          </h2>
          <Link href="/games" className={styles.more}>
            See all the games
          </Link>
        </div>
        <p className={styles.sectionLede}>
          Small web apps for game nights and talks. Two started as talks: the Self-Driving
          Playground for an introduction to control systems, and{" "}
          <a href="https://types.adalie.me">Type Lab</a>, a live Rust workshop on type systems.
        </p>
        <ul className={styles.games}>
          {games.map((game) => {
            const shot = game.shots[0];
            return (
              <li key={game.slug}>
                <Link href={`/games#${sectionId(game.slug)}`} className={styles.game}>
                  <span className={styles.gameShot}>
                    {/* biome-ignore lint/performance/noImgElement: Static screenshot; images are unoptimized on this site. */}
                    <img
                      src={shot.src}
                      className={
                        shot.orientation === "phone" ? styles.gameShotPhone : styles.gameShotWide
                      }
                      alt=""
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </span>
                  <span className={styles.gameName}>{game.name}</span>
                  <span className={styles.gameKind}>{game.kind}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <ProjectSection id="robotics" title="Robotics" projects={robotics} />
      <ProjectSection id="minecraft" title="Minecraft mods" projects={minecraft} compact />
      <ProjectSection id="other" title="Other projects" projects={other} compact />
    </article>
  );
}

function ProjectSection({
  id,
  title,
  projects,
  compact = false,
}: {
  id: string;
  title: string;
  projects: Project[];
  compact?: boolean;
}) {
  return (
    <section className={styles.section} aria-labelledby={id}>
      <div className={styles.sectionHead}>
        <h2 id={id} className={styles.sectionTitle}>
          {title}
        </h2>
      </div>
      <ul className={compact ? styles.compactList : styles.list}>
        {projects.map((project) => (
          <li key={project.name} className={styles.project}>
            <Meta project={project} />
            <div className={styles.projectMain}>
              <h3 className={styles.projectName}>
                {project.url ? <a href={project.url}>{project.name}</a> : project.name}
              </h3>
              <Body project={project} />
              {project.media && (
                <div className={styles.mediaRow} data-count={project.media.length}>
                  {project.media.map((media) => (
                    <Picture key={media.src} media={media} />
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Meta({ project }: { project: Project }) {
  return (
    <dl className={styles.meta}>
      <div>
        <dt className={styles.visuallyHidden}>Role</dt>
        <dd className={styles.role}>{project.role}</dd>
      </div>
      {project.years && (
        <div>
          <dt className={styles.visuallyHidden}>Years</dt>
          <dd className={styles.years}>{project.years}</dd>
        </div>
      )}
      {project.stat && (
        <div>
          <dt className={styles.visuallyHidden}>Reach</dt>
          <dd className={styles.stat}>{project.stat}</dd>
        </div>
      )}
    </dl>
  );
}

function Body({ project }: { project: Project }) {
  return (
    <>
      <p className={styles.description}>{project.description}</p>
      {project.highlights && (
        <ul className={styles.highlights}>
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>
      )}
      {project.built && <p className={styles.built}>Built with {project.built}</p>}
      {project.links && (
        <ul className={styles.links}>
          {project.links.map((link) => (
            <li key={link.url}>
              <a href={link.url}>{link.label}</a>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function Picture({ media }: { media: Media }) {
  const image = (
    // biome-ignore lint/performance/noImgElement: Static image; images are unoptimized on this site.
    <img
      src={media.src}
      alt={media.alt}
      width={media.width}
      height={media.height}
      loading="lazy"
      decoding="async"
    />
  );
  if (!media.video) return <figure className={styles.picture}>{image}</figure>;
  return (
    <figure className={styles.picture}>
      <a href={media.video} className={styles.video}>
        {image}
        <span className={styles.play} aria-hidden="true">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M8 5.5v13l10.5-6.5z" />
          </svg>
        </span>
        <span className={styles.visuallyHidden}>Watch on YouTube</span>
      </a>
    </figure>
  );
}
