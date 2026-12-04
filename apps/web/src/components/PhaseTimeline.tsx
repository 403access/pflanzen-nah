import type { PlantPhase } from "@pflanzen-nah/shared";
import { Droplets, Sun, ThermometerSun } from "lucide-react";

export function PhaseTimeline({ phases }: { phases: PlantPhase[] }) {
  return (
    <ol className="timeline" aria-label="Entwicklungsphasen">
      {phases.map((phase, index) => (
        <li className="timeline__item" key={phase.key}>
          <div className="timeline__marker" aria-hidden="true">
            <span>{String(index + 1).padStart(2, "0")}</span>
          </div>
          <div className="timeline__content">
            <div className="timeline__head">
              <h3>{phase.label}</h3>
              <span className="timeline__duration">{phase.duration}</span>
            </div>
            <dl className="timeline__facts">
              <div>
                <dt>
                  <ThermometerSun size={14} aria-hidden="true" /> Temperatur
                </dt>
                <dd>{phase.temperature}</dd>
              </div>
              <div>
                <dt>
                  <Droplets size={14} aria-hidden="true" /> Feuchte
                </dt>
                <dd>{phase.humidity}</dd>
              </div>
              <div>
                <dt>
                  <Sun size={14} aria-hidden="true" /> Licht
                </dt>
                <dd>{phase.light}</dd>
              </div>
            </dl>
            <p className="timeline__notes">{phase.notes}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
