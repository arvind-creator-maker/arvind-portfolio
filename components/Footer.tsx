import Link from "next/link";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
];

export function Footer() {
  return (
    <footer className="border-t border-black bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-8 md:py-16">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-heading text-lg font-bold text-black">
              Arvind Rathor
            </p>
            <p className="mt-1 text-sm text-black/70">
              © {new Date().getFullYear()} Arvind Rathor. All rights reserved.
            </p>
          </div>
          <nav>
            <ul className="flex flex-wrap gap-6">
              {footerLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-sm font-medium text-black underline-offset-4 hover:text-accent hover:underline transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="#newsletter"
                  className="text-sm font-medium text-black underline-offset-4 hover:text-accent hover:underline transition-colors"
                >
                  Newsletter
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
