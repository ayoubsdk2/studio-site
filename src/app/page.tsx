import Image from "next/image";
import Link from "next/link";
import FinalCta from "@/components/FinalCta";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/content/projects";
import { process_, reasons, services } from "@/content/services";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta(null, site.description, "/");

/** Editorial rhythm for the six cards on a 12-column grid. */
const layout = [
  { span: "md:col-span-7", frame: "aspect-[4/3]" },
  { span: "md:col-span-5 md:mt-40", frame: "aspect-[4/5]" },
  { span: "md:col-span-5", frame: "aspect-[4/5]" },
  { span: "md:col-span-7 md:mt-24", frame: "aspect-[4/3]" },
  { span: "md:col-span-6", frame: "aspect-[4/3]" },
  { span: "md:col-span-6 md:mt-24", frame: "aspect-[4/3]" },
];

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[max(40rem,100svh)] flex-col justify-end overflow-hidden">
        <div className="hero-image absolute inset-x-0 top-0 h-[58%] lg:h-full">
          <Image
            src="/work/perfume-hero.jpg"
            alt="Fluted perfume bottle glowing amber in a dark studio, from the concept film Amber Hour"
            fill
            preload
            sizes="100vw"
            className="object-cover object-[84%_center] lg:object-center"
          />
          <div className="absolute inset-0 bg-[linear-gradient(to_top,var(--color-ink)_2%,transparent_45%)] lg:bg-[linear-gradient(to_right,rgb(8_8_8/.82),transparent_62%)]" />
        </div>
        <div className="wrap relative pt-24 pb-14 lg:pb-20">
          <h1 className="display !text-[clamp(2rem,5.3vw,5.5rem)]">
            <span className="rise" style={{ "--d": ".25s" } as React.CSSProperties}>We create films </span>
            <span className="rise" style={{ "--d": ".4s" } as React.CSSProperties}>that make brands </span>
            <span className="rise" style={{ "--d": ".55s" } as React.CSSProperties}>unforgettable.</span>
          </h1>
          <div className="rise mt-8" style={{ "--d": ".8s" } as React.CSSProperties}>
            <p className="lead !text-bone/80">
              Cinematic advertising crafted through creative direction, AI innovation, and visual storytelling.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/work" className="btn btn-solid">Explore Our Work</Link>
              <Link href="/contact" className="btn btn-line">Start a Project</Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="work-title" className="wrap section">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <h2 id="work-title" className="title">Selected Work</h2>
            <p className="lead mt-5">A collection of visual stories created to make products impossible to ignore.</p>
          </div>
          <p className="max-w-xs text-sm text-ash">
            These are self-initiated concept projects shown as style frames. They are not client commissions.
          </p>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-16 md:grid-cols-12">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} className={layout[i % 6].span} frame={layout[i % 6].frame} />
          ))}
        </div>
        <p className="mt-16 text-center"><Link href="/work" className="btn btn-line">See all work</Link></p>
      </section>

      <section aria-labelledby="services-title" className="bg-coal">
        <div className="wrap section">
          <h2 id="services-title" className="title">What We Create</h2>
          <ul className="mt-14 border-t border-line">
            {services.map((s) => (
              <li key={s.id} className="border-b border-line">
                <Link href={`/services#${s.id}`} className="group grid gap-3 py-8 md:grid-cols-2 md:items-baseline md:gap-12">
                  <h3 className="text-2xl transition-colors group-hover:text-gold md:text-4xl">{s.title}</h3>
                  <p className="max-w-lg text-ash transition-colors group-hover:text-bone">{s.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-title" className="wrap section">
        <h2 id="process-title" className="title">From Concept to Screen</h2>
        <ol className="mt-14 grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process_.map((step, i) => (
            <li key={step.title} className="bg-ink py-8 sm:px-6 lg:py-10">
              <span className="font-display text-5xl text-gold" aria-hidden>0{i + 1}</span>
              <h3 className="mt-10 text-2xl">{step.title}</h3>
              <p className="mt-3 text-ash">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="why-title" className="wrap section !pt-0">
        <div className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
          <div>
            <h2 id="why-title" className="title">A New Approach to Commercial Production</h2>
            <div className="reveal relative mt-10 aspect-[4/5] max-lg:hidden">
              <Image src="/work/watch-cover.jpg" alt="Detail of a gold watch from the concept film Quiet Seconds" fill sizes="35vw" className="object-cover" />
            </div>
          </div>
          <dl className="grid content-start gap-x-10 sm:grid-cols-2 lg:pt-3">
            {reasons.map((r) => (
              <div key={r.title} className="border-t border-line py-8">
                <dt className="font-display text-2xl leading-tight">{r.title}</dt>
                <dd className="mt-3 text-ash">{r.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
