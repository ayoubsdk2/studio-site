import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FinalCta from "@/components/FinalCta";
import { getProject, projects } from "@/content/projects";
import { pageMeta } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) return {};
  return pageMeta(`${p.title}${p.concept ? " (Concept)" : ""}`, p.summary, `/work/${p.slug}`, p.cover);
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];

  return (
    <>
      <article>
        <header className="wrap pt-36 pb-12 md:pt-44">
          <Link href="/work" className="link text-sm">All work</Link>
          <h1 className="display mt-8">{project.title}</h1>
          <p className="mt-5 text-gold">
            {project.label}
            {project.concept && <span className="ml-3 border border-line px-2 py-0.5 text-sm text-ash">Concept project, not client work</span>}
          </p>
        </header>

        <div className="wrap">
          <div className="relative aspect-[4/3] overflow-hidden bg-coal md:aspect-[3/2]">
            {project.video ? (
              <video src={project.video} poster={project.cover} controls playsInline preload="none" aria-label={`${project.title} film`} className="size-full object-cover" />
            ) : (
              <Image src={project.cover} alt={project.coverAlt} fill preload sizes="(min-width: 1440px) 1300px, 100vw" className="object-cover" />
            )}
          </div>
          {!project.video && <p className="mt-3 text-sm text-ash">Style frame. The film for this concept has not been produced yet.</p>}
        </div>

        <div className="wrap section grid gap-16 md:grid-cols-2">
          <section>
            <h2 className="text-3xl">Project overview</h2>
            <p className="lead mt-5">{project.overview}</p>
          </section>
          <section>
            <h2 className="text-3xl">Creative concept</h2>
            <p className="lead mt-5">{project.idea}</p>
          </section>
        </div>

        <figure className="wrap">
          <div className="reveal relative aspect-[2.39/1] bg-coal">
            <Image src={project.detail} alt={project.detailAlt} fill sizes="(min-width: 1440px) 1300px, 100vw" className="object-cover" />
          </div>
        </figure>

        <section className="wrap section">
          <h2 className="text-3xl">Production details</h2>
          <dl className="mt-8 border-t border-line">
            {project.production.map((row) => (
              <div key={row.term} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[14rem_1fr]">
                <dt className="text-ash">{row.term}</dt>
                <dd>{row.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      </article>

      <nav aria-label="Next project" className="wrap pb-28">
        <Link href={`/work/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-line py-8">
          <span>
            <span className="block text-sm text-ash">Next project</span>
            <span className="font-display text-3xl transition-colors group-hover:text-gold md:text-5xl">{next.title}</span>
          </span>
          <span className="relative block aspect-video w-32 shrink-0 md:w-56">
            <Image src={next.cover} alt="" fill sizes="224px" className="object-cover" />
          </span>
        </Link>
      </nav>
      <FinalCta />
    </>
  );
}
