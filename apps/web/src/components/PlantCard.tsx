import { formatIndoorOutdoor, type Plant } from "@pflanzen-nah/shared";
import { ArrowUpRight, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { plantImageSrc, plantPath } from "../lib/plant";
import { StatusBadge } from "./StatusBadge";

export function PlantCard({ plant, priority = false }: { plant: Plant; priority?: boolean }) {
  const image = plantImageSrc(plant);
  return (
    <article className="plant-card">
      <Link
        to={plantPath(plant)}
        className="plant-card__link"
        aria-label={`${plant.commonNameDe} – ${plant.scientificName}`}
      >
        <div className="plant-card__media">
          {image ? (
            <img
              src={image}
              alt={plant.image?.alt ?? plant.commonNameDe}
              width={plant.image?.width}
              height={plant.image?.height}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
            />
          ) : (
            <div className="plant-card__placeholder" aria-hidden="true">
              <Leaf size={30} />
            </div>
          )}
          <div className="plant-card__badge">
            <StatusBadge status={plant.legal.status} compact size="sm" />
          </div>
        </div>
        <div className="plant-card__body">
          <p className="plant-card__family">
            {plant.family} <span aria-hidden="true">·</span>{" "}
            {formatIndoorOutdoor(plant.cultivation.indoorOutdoor)}
          </p>
          <h3>{plant.commonNameDe}</h3>
          <p className="plant-card__scientific">{plant.scientificName}</p>
          <p className="plant-card__summary">{plant.summary}</p>
          <span className="plant-card__more">
            Steckbrief öffnen <ArrowUpRight size={15} aria-hidden="true" />
          </span>
        </div>
      </Link>
    </article>
  );
}
