import { DISCLAIMER, SITE } from "@pflanzen-nah/shared";
import { ArrowUpRight, ExternalLink, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { DOCS_URL } from "../lib/env";
import { Logo } from "./SiteHeader";

const FOOTER_LINKS = [
  {
    title: "Register",
    links: [
      { label: "Alle Pflanzen", to: "/pflanzen" },
      { label: "Quellenregister", to: "/quellen" },
      { label: "Methodik & Abgrenzung", to: "/methodik" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Logo />
          <p>
            Ein offenes, quellenbasiertes Nachschlagewerk zu verschreibungspflichtigen und
            betäubungsmittelrechtlich regulierten Pflanzen.
          </p>
          <div className="site-footer__meta">
            <span className="mono">Stand {SITE.lastVerifiedAt}</span>
            <span className="mono">Version {SITE.version}</span>
          </div>
        </div>

        <div className="site-footer__column">
          <h2 className="site-footer__heading">Register</h2>
          {FOOTER_LINKS[0]?.links.map((link) => (
            <Link key={link.to} to={link.to} className="site-footer__link">
              {link.label}
            </Link>
          ))}
        </div>

        <div className="site-footer__column">
          <h2 className="site-footer__heading">Projekt</h2>
          <a className="site-footer__link" href={DOCS_URL}>
            Dokumentation
          </a>
          <a className="site-footer__link" href={SITE.repository}>
            <ExternalLink size={14} aria-hidden="true" /> GitHub
          </a>
          <a className="site-footer__link" href={`${SITE.repository}/blob/main/LICENSE-DATA`}>
            Datenlizenz (CC BY-SA 4.0)
          </a>
          <a className="site-footer__link" href={`${SITE.repository}/blob/main/LICENSE`}>
            Code (MIT)
          </a>
        </div>

        <div className="site-footer__column">
          <h2 className="site-footer__heading">Amtliche Quellen</h2>
          <a
            className="site-footer__link"
            href="https://www.gesetze-im-internet.de/amvv/anlage_1.html"
          >
            AMVV Anlage 1 <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a
            className="site-footer__link"
            href="https://www.gesetze-im-internet.de/btmg_1981/anlage_iii.html"
          >
            BtMG Anlage III <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a
            className="site-footer__link"
            href="https://www.bfarm.de/DE/Bundesopiumstelle/Betaeubungsmittel/_node.html"
          >
            BfArM Bundesopiumstelle <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="container site-footer__disclaimer">
        <Leaf size={18} aria-hidden="true" />
        <p>{DISCLAIMER}</p>
      </div>

      <div className="container site-footer__bottom">
        <span>© 2026 PflanzenNah contributors</span>
        <span>Kein medizinischer oder rechtlicher Rat.</span>
        <span className="mono">Made with Bun, React, Drizzle & SQLite</span>
      </div>
    </footer>
  );
}
