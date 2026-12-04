import { ArrowLeft, Leaf, Search } from "lucide-react";
import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <span className="not-found__mark" aria-hidden="true">
          <Leaf size={34} />
        </span>
        <p className="eyebrow">404 · Nicht gefunden</p>
        <h1>Diese Pflanze steht nicht im Register.</h1>
        <p>
          Vielleicht ist der Link veraltet, oder die Pflanze fällt nicht unter die
          Aufnahmekriterien. Im Explorer findest du alle 35 regulierten Arten.
        </p>
        <div className="not-found__actions">
          <Link to="/pflanzen" className="button button--primary">
            <Search size={16} aria-hidden="true" /> Zum Explorer
          </Link>
          <Link to="/" className="button button--secondary">
            <ArrowLeft size={16} aria-hidden="true" /> Zur Startseite
          </Link>
        </div>
      </div>
    </section>
  );
}
