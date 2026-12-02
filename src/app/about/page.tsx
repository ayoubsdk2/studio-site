import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import FinalCta from "@/components/FinalCta";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("About", `${site.name} is an independent creative production studio combining visual storytelling, cinematic aesthetics and AI production tools.`, "/about");

const principles = [
  { title: "The idea leads", text: "We start with what the audience should feel and remember, then choose how to make it." },
  { title: "Craft decides what ships", text: "Generated images are drafts until the edit, grade and sound make them a film." },
  { title: "Honest about the medium", text: "We say what AI tools can do well for your product, and where they cannot yet." },
];

export default function About() {
  return (
    <>
      <PageIntro title="Creativity meets technology.">
        {site.name} is an independent creative production studio. We combine visual storytelling, cinematic aesthetics
        and emerging AI production tools to make advertising for brands that care how they are seen.
      </PageIntro>

      <div className="wrap">
        <div className="reveal relative aspect-[4/3] md:aspect-[2.39/1]">
          <Image src="/work/fashion-detail.jpg" alt="Folds of champagne gold silk catching a narrow light" fill sizes="100vw" className="object-cover" />
        </div>
      </div>

      <section aria-labelledby="how-title" className="wrap section grid gap-12 lg:grid-cols-2 lg:gap-20">
        <h2 id="how-title" className="title">A film studio&rsquo;s discipline, with new tools on set</h2>
        <div className="space-y-5">
          <p className="lead">
            AI video has widened what can be put on screen. It has not changed what makes an advertisement work:
            a clear idea, considered light, good timing and sound that belongs to the picture.
          </p>
          <p className="lead">
            We direct these tools the way a production directs a camera, with references, storyboards and a point of view,
            and we finish every piece by hand in post-production.
          </p>
        </div>
      </section>

      <section aria-labelledby="principles-title" className="wrap pb-32">
        <h2 id="principles-title" className="sr-only">Working principles</h2>
        <ul className="grid gap-x-12 md:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} className="border-t border-line py-8">
              <h3 className="text-2xl">{p.title}</h3>
              <p className="mt-4 text-ash">{p.text}</p>
            </li>
          ))}
        </ul>
      </section>
      <FinalCta />
    </>
  );
}
