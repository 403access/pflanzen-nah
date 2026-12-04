import type { Plant } from "@pflanzen-nah/shared";
import {
  cannabisSativa,
  cathaEdulis,
  echinopsisPachanoi,
  erythroxylumCoca,
  lophophoraWilliamsii,
  psilocybeCubensis,
  salviaDivinorum,
} from "./plants/controlled";
import { aconitumNapellus } from "./plants/prescription-01";
import {
  atropaBelladonna,
  colchicumAutumnale,
  convallariaMajalis,
  daturaStramonium,
} from "./plants/prescription-02";
import {
  digitalisLanata,
  digitalisPurpurea,
  ephedraSinica,
  hyoscyamusNiger,
  hypericumPerforatum,
} from "./plants/prescription-03";
import {
  lobeliaInflata,
  mandragoraOfficinarum,
  piperMethysticum,
  podophyllumPeltatum,
} from "./plants/prescription-04";
import {
  drimiaMaritima,
  pulsatillaVulgaris,
  rauvolfiaSerpentina,
  scopoliaCarniolica,
  strophanthusKombe,
  strychnosNuxVomica,
} from "./plants/prescription-05";
import {
  citrullusColocynthis,
  coniumMaculatum,
  convolvulusScammonia,
  hydrastisCanadensis,
  ipomoeaPurga,
  papaverSomniferum,
  physostigmaVenenosum,
  veratrumAlbum,
} from "./plants/prescription-06";

/**
 * Curated base dataset. Every entry is validated by `plantSchema` in
 * `validateCuratedPlants` and enriched with images/reference metadata by the
 * pipeline before it is written to SQLite.
 */
export const curatedPlants: Plant[] = [
  // Verschreibungspflichtig / bedingt / BtM / MedCanG
  aconitumNapellus,
  atropaBelladonna,
  colchicumAutumnale,
  convallariaMajalis,
  daturaStramonium,
  digitalisPurpurea,
  digitalisLanata,
  ephedraSinica,
  hyoscyamusNiger,
  hypericumPerforatum,
  piperMethysticum,
  lobeliaInflata,
  mandragoraOfficinarum,
  podophyllumPeltatum,
  pulsatillaVulgaris,
  rauvolfiaSerpentina,
  drimiaMaritima,
  scopoliaCarniolica,
  strophanthusKombe,
  strychnosNuxVomica,
  veratrumAlbum,
  hydrastisCanadensis,
  physostigmaVenenosum,
  coniumMaculatum,
  citrullusColocynthis,
  ipomoeaPurga,
  convolvulusScammonia,
  papaverSomniferum,
  cannabisSativa,
  // Kontrolliert / nicht verschreibbar
  erythroxylumCoca,
  salviaDivinorum,
  lophophoraWilliamsii,
  echinopsisPachanoi,
  psilocybeCubensis,
  cathaEdulis,
];

export const curatedBySlug = new Map(curatedPlants.map((plant) => [plant.slug, plant]));

export const curatedCounts = {
  total: curatedPlants.length,
  prescription: curatedPlants.filter(
    (plant) =>
      plant.legal.status !== "controlled_prohibited" &&
      plant.legal.status !== "controlled_tradeable",
  ).length,
  controlled: curatedPlants.filter(
    (plant) =>
      plant.legal.status === "controlled_prohibited" ||
      plant.legal.status === "controlled_tradeable",
  ).length,
};
