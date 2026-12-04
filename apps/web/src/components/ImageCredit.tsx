import type { PlantImage } from "@pflanzen-nah/shared";
import { Camera, ExternalLink } from "lucide-react";

export function ImageCredit({ image }: { image: PlantImage | null }) {
  if (!image) return null;
  return (
    <p className="image-credit">
      <Camera size={13} aria-hidden="true" />
      <span>
        {image.credit} · {image.license} ·{" "}
        <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">
          Wikimedia Commons <ExternalLink size={11} aria-hidden="true" />
        </a>
      </span>
    </p>
  );
}
