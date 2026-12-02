import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...site.nav.map((n) => n.href), ...projects.map((p) => `/work/${p.slug}`)];
  return paths.map((path) => ({ url: `${site.url}${path === "/" ? "" : path}` }));
}
