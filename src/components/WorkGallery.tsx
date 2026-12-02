"use client";

import { useEffect, useState } from "react";
import ProjectCard from "./ProjectCard";
import { categories, projects, type Category } from "@/content/projects";

const slug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-");
const filters = ["All", ...categories] as const;

export default function WorkGallery() {
  const [active, setActive] = useState<"All" | Category>("All");

  // The chosen filter lives in the URL hash so it survives sharing and "back".
  useEffect(() => {
    const sync = () => setActive(categories.find((c) => `#${slug(c)}` === window.location.hash) ?? "All");
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const choose = (filter: "All" | Category) => {
    setActive(filter);
    history.replaceState(history.state, "", filter === "All" ? window.location.pathname : `#${slug(filter)}`);
  };
  const shown = projects.filter((p) => active === "All" || p.category === active);

  return (
    <div className="wrap pb-32">
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-8 gap-y-2 border-b border-line">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={active === f}
            onClick={() => choose(f)}
            className="-mb-px min-h-11 cursor-pointer border-b border-transparent text-ash transition-colors hover:text-bone aria-pressed:border-gold aria-pressed:text-bone"
          >
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{shown.length} {shown.length === 1 ? "project" : "projects"} shown</p>
      {shown.length === 0 ? (
        <p className="py-24 text-center text-ash">No projects in this category yet. Choose another filter.</p>
      ) : (
        <div key={active} className="page-enter mt-14 grid gap-x-8 gap-y-16 md:grid-cols-2">
          {shown.map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              className={shown.length === 1 ? "md:col-span-2" : ""}
              frame={shown.length === 1 ? "aspect-[4/3] md:aspect-video" : "aspect-[4/3]"}
              sizes={shown.length === 1 ? "100vw" : undefined}
            />
          ))}
        </div>
      )}
    </div>
  );
}
