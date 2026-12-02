/** Global settings. Change the brand name or contact email here and it updates everywhere. */
export const site = {
  name: "STUDIO NAME",
  email: "hello@yourstudio.com",
  tagline: "Cinematic AI Advertising & Creative Production",
  description:
    "Premium cinematic advertising and AI-powered commercial video production for ambitious brands worldwide.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://www.yourstudio.com"),
  nav: [
    { href: "/", label: "Home" },
    { href: "/work", label: "Work" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ],
};
