import Link from "next/link";

export default function FinalCta() {
  return (
    <section aria-labelledby="cta-title" className="border-t border-line bg-coal">
      <div className="wrap section text-center">
        <h2 id="cta-title" className="display">
          Your next campaign<br className="hidden sm:block" /> starts with an idea.
        </h2>
        <p className="lead mx-auto mt-7">Let&rsquo;s create something extraordinary for your brand.</p>
        <Link href="/contact" className="btn btn-solid mt-10">Start a Project</Link>
      </div>
    </section>
  );
}
