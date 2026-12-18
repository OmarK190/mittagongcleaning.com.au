"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/config/site";
import { SERVICES } from "@/config/services";

const NAV = [
  { href: "/services", label: "Services" },
  { href: "/pricing", label: "Pricing" },
  { href: "/areas", label: "Areas" },
  { href: "/get-a-quote", label: "Get a quote" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-baseline gap-2 no-underline">
          <span className="font-display text-xl font-semibold text-olive">Mittagong</span>
          <span className="text-sm font-semibold tracking-wide text-parade">Cleaning</span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          <div className="group relative">
            <Link href="/services" className="text-sm font-semibold text-ink hover:text-parade">
              Services
            </Link>
            <div className="invisible absolute left-0 top-full z-20 w-72 rounded-2xl border border-line bg-paper p-3 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
              {SERVICES.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="block rounded-lg px-3 py-2 text-sm text-ink hover:bg-cream"
                >
                  {service.shortLabel}
                </Link>
              ))}
            </div>
          </div>
          {NAV.slice(1).map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-semibold text-ink hover:text-parade">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href={SITE.phoneHref} className="text-sm font-semibold text-olive">
            {SITE.phoneDisplay}
          </a>
          <Link href="/get-a-quote" className="btn btn-primary px-4 py-2 text-sm">
            Get a free quote
          </Link>
        </div>

        <button
          type="button"
          className="btn btn-ghost px-3 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav-panel"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-nav-panel" className="border-t border-line bg-paper lg:hidden">
          <nav className="container-page flex flex-col gap-1 py-4" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-semibold"
              >
                {item.label}
              </Link>
            ))}
            <a href={SITE.phoneHref} className="btn btn-dark mt-2">
              Call {SITE.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
