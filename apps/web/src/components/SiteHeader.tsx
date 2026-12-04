import { Leaf, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { DOCS_URL } from "../lib/env";

const NAV_ITEMS = [
  { to: "/pflanzen", label: "Pflanzen" },
  { to: "/quellen", label: "Quellen" },
  { to: "/methodik", label: "Methodik" },
];

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="logo">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 48 48" role="presentation">
          <circle cx="24" cy="24" r="22" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M24 36c0-8 4-14 12-17-1 9-5 14-12 17Z" fill="currentColor" opacity="0.9" />
          <path
            d="M24 36c0-7-3.5-12.5-10.5-15.5C14.5 29 18 34 24 36Z"
            fill="currentColor"
            opacity="0.55"
          />
          <path d="M24 36V18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="13" r="1.6" fill="currentColor" />
        </svg>
      </span>
      {!compact && (
        <span className="logo__word">
          Pflanzen<span>Nah</span>
        </span>
      )}
    </span>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Route changes must close the mobile navigation.
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname/search are intentional triggers
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.search]);

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="site-header__brand" aria-label="PflanzenNah – Startseite">
          <Logo />
        </Link>
        <nav className="site-nav" aria-label="Hauptnavigation">
          <button
            type="button"
            className="site-nav__toggle"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
            <span>{open ? "Schließen" : "Menü"}</span>
          </button>
          <div id="mobile-navigation" className={`site-nav__links ${open ? "is-open" : ""}`}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}
              >
                {item.label}
              </NavLink>
            ))}
            <a className="site-nav__link" href={DOCS_URL}>
              Dokumentation
            </a>
            <NavLink to="/pflanzen" className="button button--primary site-nav__cta">
              <Leaf size={16} aria-hidden="true" />
              Pflanzen entdecken
            </NavLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
