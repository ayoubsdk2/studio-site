import ContactForm from "@/components/ContactForm";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/metadata";

export const metadata = pageMeta("Contact", "Tell us about your product and campaign to start a project or request a quote.", "/contact");

export default function Contact() {
  return (
    <div className="wrap pt-40 pb-32 md:pt-48">
      <h1 className="display max-w-[18ch]">Let&rsquo;s create something extraordinary.</h1>
      <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_2fr] lg:gap-24">
        <div>
          <p className="lead">Tell us about the product, who it is for and where the advertisement will run.</p>
          <p className="mt-8 text-sm text-ash">Email</p>
          <a href={`mailto:${site.email}`} className="link text-lg break-all">{site.email}</a>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
