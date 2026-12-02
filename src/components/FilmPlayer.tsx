"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "@/content/projects";

const embedUrl = (film: NonNullable<Project["film"]>) => {
  const e = film.embed;
  if (!e || !/^[\w-]{3,40}$/.test(e.id)) return null;
  return e.provider === "vimeo"
    ? `https://player.vimeo.com/video/${e.id}?autoplay=1&dnt=1`
    : `https://www.youtube-nocookie.com/embed/${e.id}?autoplay=1&rel=0`;
};

/** The main presentation on a project page: a film if one is set, otherwise the cover still. */
export default function FilmPlayer({ project }: { project: Project }) {
  const { film } = project;
  const [loaded, setLoaded] = useState(false);
  const aspect = film?.aspect ?? "16/9";
  const vertical = aspect === "9/16";
  const embed = film ? embedUrl(film) : null;

  const poster = (
    <Image
      src={project.cover}
      alt={project.coverAlt}
      fill
      preload
      sizes={vertical ? "420px" : "(min-width: 1440px) 1300px, 100vw"}
      className="object-cover"
    />
  );

  // Still image (no film yet)
  if (!film || (!film.src && !embed))
    return (
      <>
        <div className="relative aspect-[4/3] overflow-hidden bg-coal md:aspect-[3/2]">{poster}</div>
        <p className="mt-3 text-sm text-ash">Style frame. The film for this concept has not been produced yet.</p>
      </>
    );

  return (
    <div className={vertical ? "mx-auto max-w-[26rem]" : ""}>
      <div className="relative overflow-hidden bg-coal" style={{ aspectRatio: aspect.replace(":", "/") }}>
        {film.src ? (
          <video
            src={film.src}
            poster={project.cover}
            controls playsInline preload="metadata"
            aria-label={`${project.title} film`}
            className="size-full object-cover"
          />
        ) : loaded ? (
          <iframe
            src={embed!}
            title={`${project.title} film`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="size-full"
          />
        ) : (
          <>
            {poster}
            <button
              type="button"
              onClick={() => setLoaded(true)}
              className="absolute inset-0 grid cursor-pointer place-items-center bg-ink/30 transition-colors hover:bg-ink/10"
            >
              <span className="flex h-14 items-center gap-3 border border-bone/50 bg-ink/70 px-6">
                <Play aria-hidden className="size-4 fill-current" /> Play film
                <span className="sr-only">: {project.title}</span>
              </span>
            </button>
          </>
        )}
      </div>
      {film.embed && !loaded && (
        <p className="mt-3 text-sm text-ash">The video is hosted on {film.embed.provider === "vimeo" ? "Vimeo" : "YouTube"} and loads when you press play.</p>
      )}
    </div>
  );
}
