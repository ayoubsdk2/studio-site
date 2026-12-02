import Link from "next/link";
import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1fr_auto_auto] md:gap-24">
        <div>
          <p className="font-display text-2xl tracking-[0.14em]">{site.name}</p>
          <p className="mt-3 max-w-xs text-ash">{site.tagline}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-ash transition-colors hover:text-bone">{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-2">
          <a href={`mailto:${site.email}`} className="link">{site.email}</a>
          <p className="max-w-56 text-sm text-ash">Work shown on this site is self-initiated concept work, not client commissions.</p>
          <p className="text-sm text-ash">© {new Date().getFullYear()} {site.name}</p>
        </div>
      </div>
    </footer>
  );
}
