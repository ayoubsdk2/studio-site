"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    // Keep keyboard and screen reader focus inside the open menu.
    const rest = document.querySelectorAll<HTMLElement>("main, footer");
    rest.forEach((el) => (el.inert = true));
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = "";
      rest.forEach((el) => (el.inert = false));
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-500 ${scrolled || open ? "border-line bg-ink" : "border-transparent"}`}>
      <div className="wrap flex h-20 items-center justify-between gap-6">
        <Link href="/" className="min-w-0 truncate font-display text-lg tracking-[0.14em] whitespace-nowrap sm:text-xl">
          {site.name}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className="border-b border-transparent py-1 text-[0.9375rem] text-bone/75 transition-colors hover:text-bone aria-[current=page]:border-gold aria-[current=page]:text-bone"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-line !min-h-11 !px-5">Start a Project</Link>
        </nav>

        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden /> : <Menu aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="page-enter flex h-[calc(100dvh-5rem)] flex-col justify-between overflow-y-auto bg-ink lg:hidden">
          <ul className="wrap pt-6">
            {site.nav.map((item) => (
              <li key={item.href} className="border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className="block py-4 font-display text-3xl aria-[current=page]:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="wrap py-8">
            <Link href="/contact" onClick={() => setOpen(false)} className="btn btn-solid w-full">Start a Project</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
