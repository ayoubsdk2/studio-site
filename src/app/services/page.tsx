import Link from "next/link";
import PageIntro from "@/components/PageIntro";
import FinalCta from "@/components/FinalCta";
import { formats, services } from "@/content/services";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Services", "Cinematic AI commercials, product films, social advertising, creative direction, video production and sound design.", "/services");

export default function Services() {
  return (
    <>
      <PageIntro title="Services">
        Take one service or the whole path from idea to finished film. Every project is quoted to its scope.
      </PageIntro>

      <div className="wrap">
        {services.map((s) => (
          <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="grid scroll-mt-24 gap-10 border-t border-line py-16 lg:grid-cols-2 lg:gap-20">
            <div>
              <h2 id={`${s.id}-title`} className="text-3xl md:text-5xl">{s.title}</h2>
              <p className="mt-6 max-w-lg text-xl">{s.summary}</p>
              <p className="mt-4 max-w-lg text-ash">{s.detail}</p>
              <Link href="/contact" className="btn btn-line mt-8">Request a Quote</Link>
            </div>
            <div className="grid content-start gap-10 sm:grid-cols-2">
              {([["Deliverables", s.deliverables], ["Use cases", s.uses]] as const).map(([heading, items]) => (
                <div key={heading}>
                  <h3 className="border-b border-line pb-3 text-xl text-gold">{heading}</h3>
                  <ul>
                    {items.map((item) => <li key={item} className="border-b border-line py-3 text-ash">{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section aria-labelledby="formats-title" className="bg-coal">
        <div className="wrap section">
          <h2 id="formats-title" className="title">Formats and lengths</h2>
          <p className="lead mt-5">15, 30 and 60-second edits, composed for each frame so nothing important is cropped away.</p>
          <ul className="mt-14 flex flex-col items-center gap-12 md:flex-row md:items-end md:justify-between">
            {formats.map((f) => (
              <li key={f.name} className="flex flex-col items-center text-center">
                <div
                  aria-hidden
                  className="grid max-w-full place-items-center border border-gold/60"
                  style={{ aspectRatio: f.ratio, width: f.ratio === "16 / 9" ? "min(22rem, 100%)" : f.ratio === "1 / 1" ? "15rem" : "11rem" }}
                >
                  <span className="font-display text-3xl">{f.ratio.replace(" / ", ":")}</span>
                </div>
                <h3 className="mt-5 text-xl">{f.name}</h3>
                <p className="mt-1 text-ash">{f.use}</p>
              </li>
            ))}
          </ul>
          <p className="mt-16 text-center"><Link href="/contact" className="btn btn-solid">Request a Quote</Link></p>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
