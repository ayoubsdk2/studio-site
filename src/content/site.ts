/**
 * Brand settings. Edit the defaults below, or override them without touching code by setting
 * these environment variables (locally in .env.local, on Vercel under Settings > Environment Variables):
 *
 *   NEXT_PUBLIC_STUDIO_NAME    NEXT_PUBLIC_CONTACT_EMAIL    NEXT_PUBLIC_SITE_URL
 *
 * Run `npm run check-setup` to list everything still left as a placeholder.
 */
const PLACEHOLDER = {
  name: "STUDIO NAME",
  email: "hello@yourstudio.com",
  url: "https://www.yourstudio.com",
};

const name = process.env.NEXT_PUBLIC_STUDIO_NAME || PLACEHOLDER.name;
const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || PLACEHOLDER.email;
const url = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : PLACEHOLDER.url)
).replace(/\/$/, "");

export const site = {
  name,
  email,
  url,
  tagline: "Cinematic AI Advertising & Creative Production",
  description:
    "Premium cinematic advertising and AI-powered commercial video production for ambitious brands worldwide.",
  /** True for each value still set to its placeholder. */
  placeholder: { name: name === PLACEHOLDER.name, email: email === PLACEHOLDER.email },
  /** Search engines are told to skip the site until it has a real name, so a placeholder never gets indexed. */
  indexable: name !== PLACEHOLDER.name,
  nav: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
};
