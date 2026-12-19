"use client"; // Runs in the browser, because it needs to know which page is open.

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/changes", label: "What changes" },
  { href: "/dates", label: "Your dates" },
  { href: "/checklist", label: "Checklist" },
];

export default function Header() {
  const currentPage = usePathname();

  return (
    <header className="site-header">
      <div className="container header-row">
        <p className="site-name">IAS 1 to IFRS 18</p>
        <nav aria-label="Main">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                {/* aria-current marks the open page, which globals.css underlines */}
                <Link
                  href={link.href}
                  aria-current={currentPage === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
