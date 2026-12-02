import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { Project } from "@/content/projects";

export default function ProjectCard({
  project, className = "", frame = "aspect-[4/3]", sizes = "(min-width: 768px) 50vw, 100vw",
}: { project: Project; className?: string; frame?: string; sizes?: string }) {
  return (
    <article className={className}>
      <Link href={`/work/${project.slug}`} className="group block">
        <div className={`reveal relative overflow-hidden bg-coal ${frame}`}>
          <Image
            src={project.cover}
            alt={project.coverAlt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-[1400ms] ease-out motion-safe:group-hover:scale-[1.04]"
          />
          <span className="absolute right-4 bottom-4 flex h-12 items-center gap-3 border border-bone/40 bg-ink/70 px-4 text-sm transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-ink">
            <Play aria-hidden className="size-3.5 fill-current" />
            View project
          </span>
        </div>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-3xl">{project.title}</h3>
          <p className="text-sm text-gold">
            {project.label}
            {project.concept && <span className="ml-3 border border-line px-2 py-0.5 text-ash">Concept</span>}
          </p>
        </div>
        <p className="mt-2 max-w-md text-ash">{project.summary}</p>
      </Link>
    </article>
  );
}
