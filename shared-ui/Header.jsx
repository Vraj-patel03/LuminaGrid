import { useEffect, useState } from "react";
import { solutions } from "../public-website/solutions.js";

const isHomeRoute = window.location.pathname === "/";
const homeHref = (href) => isHomeRoute ? href : `/${href}`;

const links = [
  { label: "Home", href: homeHref("#home") },
  { label: "Company", href: "/company" },
  { label: "Products", href: "#products", dropdown: true },
  { label: "LED Cabinets", href: homeHref("#engineering") },
  { label: "Projects", href: "/projects" },
  { label: "Insights", href: "/insights" },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const updateHeader = () => setIsScrolled(window.scrollY > 24);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.querySelectorAll(".nav-dropdown[open]").forEach((dropdown) => {
      dropdown.removeAttribute("open");
    });
  };

  return (
    <header className={`site-header${isScrolled ? " site-header--solid" : ""}`}>
      <div className="header-inner">
        <a className="wordmark" href={homeHref("#home")} aria-label="LuminaGrid home" onClick={closeMenu}>
          <span className="wordmark-name">lumina<span>grid</span></span>
          <span className="wordmark-tagline">DISPLAY ENGINEERING</span>
        </a>
        <button
          className={`menu-toggle${isMenuOpen ? " menu-toggle--open" : ""}`}
          type="button"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav
          className={`primary-navigation${isMenuOpen ? " primary-navigation--open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {links.map((link) => link.dropdown ? (
            <details className="nav-dropdown" key={link.label}>
              <summary>{link.label} <span className="nav-caret" aria-hidden="true" /></summary>
              <div className="nav-dropdown-menu">
                <a href="/products" onClick={closeMenu}>All solutions</a>
                {solutions.map((solution) => (
                  <a
                    key={solution.slug}
                    href={`/products?category=${solution.category.toLowerCase()}`}
                    onClick={closeMenu}
                  >
                    {solution.category} LED
                  </a>
                ))}
              </div>
            </details>
          ) : (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a className="header-quote" href={homeHref("#estimate")} onClick={closeMenu}>
            Get a quote <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
