import type { Metadata } from "next";
import { site } from "@/content/site";

/** Per-page title, description, canonical URL and social cards. */
export function pageMeta(title: string | null, description: string, path: string, image = "/og.jpg"): Metadata {
  const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.tagline}`;
  return {
    title: title ?? { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, siteName: site.name, type: "website", locale: "en_US", images: [{ url: image, alt: `${site.name}: cinematic advertising` }] },
    twitter: { card: "summary_large_image", title: full, description, images: [image] },
  };
}
