"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
        <Link
          href="/"
          className="font-heading text-xl font-bold tracking-tight text-black hover:text-accent transition-colors md:text-2xl"
        >
          Arvind Rathor
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`font-heading text-sm font-bold uppercase tracking-wide transition-colors hover:text-accent ${
                  pathname === href ? "text-accent" : "text-black"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="#newsletter"
              className="inline-block rounded border-2 border-accent bg-accent px-4 py-2 font-heading text-sm font-bold uppercase tracking-wide text-white transition-colors hover:bg-black hover:border-black"
            >
              Newsletter
            </Link>
          </li>
        </ul>

        <button
          type="button"
          aria-label="Toggle menu"
          className="rounded p-2 text-black hover:bg-black/5 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="border-t border-black bg-white px-6 py-4 md:hidden">
          <ul className="flex flex-col gap-4">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className={`block font-heading text-lg font-bold uppercase ${
                    pathname === href ? "text-accent" : "text-black"
                  }`}
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#newsletter"
                className="block rounded border-2 border-accent bg-accent px-4 py-2 font-heading text-sm font-bold uppercase text-white text-center"
                onClick={() => setMobileOpen(false)}
              >
                Newsletter
              </Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
