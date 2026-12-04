import type { SourceKind } from "@pflanzen-nah/shared";

export interface MentionPattern {
  /** Plant slug used in the curated dataset. */
  slug: string;
  /** Literal strings that indicate the plant or its scheduled substance. */
  tokens: string[];
}

export interface OfficialSourceDefinition {
  id: string;
  title: string;
  publisher: string;
  url: string;
  kind: SourceKind;
  authority: string;
  description: string;
  license: string;
  /** Tokens used by the ingest step to detect plant mentions. */
  mentions: MentionPattern[];
}

export const OFFICIAL_SOURCES: OfficialSourceDefinition[] = [
  {
    id: "amvv-anlage-1",
    title: "Anlage 1 AMVV – Stoffe und Zubereitungen nach § 1 Nr. 1",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/amvv/anlage_1.html",
    kind: "official",
    authority: "Gesetz",
    description:
      "Alphabetische Liste der Stoffe und Zubereitungen, deren Arzneimittel grundsätzlich verschreibungspflichtig sind. Enthält mehrere pflanzliche Drogen und Pflanzengattungen.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [
      { slug: "aconitum-napellus", tokens: ["Aconitum"] },
      { slug: "atropa-belladonna", tokens: ["Belladonnae folium"] },
      { slug: "colchicum-autumnale", tokens: ["Colchici flos"] },
      { slug: "convallaria-majalis", tokens: ["Convallaria-Glykoside"] },
      { slug: "datura-stramonium", tokens: ["Datura-Arten"] },
      { slug: "digitalis-purpurea", tokens: ["Digitalis folium"] },
      { slug: "digitalis-lanata", tokens: ["Digitalis folium"] },
      { slug: "ephedra-sinica", tokens: ["Ephedra-Arten"] },
      { slug: "hyoscyamus-niger", tokens: ["Hyoscyami folium"] },
      { slug: "hypericum-perforatum", tokens: ["Johanniskraut"] },
      { slug: "piper-methysticum", tokens: ["Kava-Kava-Wurzelstock"] },
      { slug: "lobelia-inflata", tokens: ["Lobeliae herba"] },
      { slug: "mandragora-officinarum", tokens: ["Mandragora officinarum"] },
      { slug: "podophyllum-peltatum", tokens: ["Podophyllum peltatum"] },
      { slug: "pulsatilla-vulgaris", tokens: ["Pulsatillae herba"] },
      { slug: "rauvolfia-serpentina", tokens: ["Rauwolfia-Arten"] },
      { slug: "drimia-maritima", tokens: ["Scilla-Glykoside"] },
      { slug: "scopolia-carniolica", tokens: ["Scopoliawurzelstock"] },
      { slug: "strophanthus-kombe", tokens: ["Strophanthi semen"] },
      { slug: "strychnos-nux-vomica", tokens: ["Strychni semen"] },
      { slug: "veratrum-album", tokens: ["Veratrum-Alkaloide"] },
      { slug: "hydrastis-canadensis", tokens: ["Hydrastiswurzelstock"] },
      { slug: "physostigma-venenosum", tokens: ["Calabar semen"] },
      { slug: "conium-maculatum", tokens: ["Conii herba"] },
      { slug: "citrullus-colocynthis", tokens: ["Colocynthidis fructus"] },
      { slug: "ipomoea-purga", tokens: ["Jalapae resina"] },
      { slug: "convolvulus-scammonia", tokens: ["Scammoniae resina"] },
    ],
  },
  {
    id: "btmg-anlage-1",
    title: "Anlage I BtMG – nicht verkehrsfähige Betäubungsmittel",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/btmg_1981/anlage_i.html",
    kind: "official",
    authority: "Gesetz",
    description:
      "Betäubungsmittel, die nicht in den Verkehr gebracht werden dürfen. Enthält unter anderem Salvia divinorum, Mescalin, Psilocybin, Psilocin und Cathinon.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [
      { slug: "salvia-divinorum", tokens: ["Salvia divinorum"] },
      { slug: "lophophora-williamsii", tokens: ["Mescalin"] },
      { slug: "echinopsis-pachanoi", tokens: ["Mescalin"] },
      { slug: "psilocybe-cubensis", tokens: ["Psilocybin", "Psilocin"] },
      { slug: "catha-edulis", tokens: ["Cathinon"] },
    ],
  },
  {
    id: "btmg-anlage-2",
    title: "Anlage II BtMG – verkehrsfähige, aber nicht verschreibungsfähige Betäubungsmittel",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/btmg_1981/anlage_ii.html",
    kind: "official",
    authority: "Gesetz",
    description:
      "Betäubungsmittel, die verkehrsfähig, aber nicht verschreibungsfähig sind. Enthält die Cocapflanze Erythroxylum coca.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [{ slug: "erythroxylum-coca", tokens: ["Erythroxylum coca"] }],
  },
  {
    id: "btmg-anlage-3",
    title: "Anlage III BtMG – verkehrsfähige und verschreibungsfähige Betäubungsmittel",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/btmg_1981/anlage_iii.html",
    kind: "official",
    authority: "Gesetz",
    description:
      "Verkehrsfähige und verschreibungsfähige Betäubungsmittel. Enthält Opium aus Papaver somniferum, Cocain und Cathin.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [
      { slug: "papaver-somniferum", tokens: ["Opium"] },
      { slug: "erythroxylum-coca", tokens: ["Cocain"] },
      { slug: "catha-edulis", tokens: ["Cathin"] },
    ],
  },
  {
    id: "btmg-paragraf-1",
    title: "§ 1 BtMG – Betäubungsmittel",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/btmg_1981/__1.html",
    kind: "official",
    authority: "Gesetz",
    description:
      "Definiert Betäubungsmittel als die in den Anlagen I bis III aufgeführten Stoffe und Zubereitungen.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [],
  },
  {
    id: "btmg-paragraf-2",
    title: "§ 2 BtMG – Sonstige Begriffe",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/btmg_1981/__2.html",
    kind: "official",
    authority: "Gesetz",
    description:
      "Der Stoffbegriff umfasst ausdrücklich Pflanzen, Pilze, Flechten sowie deren Teile und Bestandteile. Grundlage für die Einordnung mescalin- und psilocybinhaltiger Organismen.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [
      { slug: "lophophora-williamsii", tokens: ["Pflanzen, Algen, Pilze"] },
      { slug: "echinopsis-pachanoi", tokens: ["Pflanzen, Algen, Pilze"] },
      { slug: "psilocybe-cubensis", tokens: ["Pflanzen, Algen, Pilze"] },
    ],
  },
  {
    id: "medcang",
    title: "Medizinal-Cannabisgesetz (MedCanG)",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/medcang/",
    kind: "official",
    authority: "Gesetz",
    description:
      "Regelt Verschreibung, Abgabe und Verkehr von Cannabis zu medizinischen und medizinisch-wissenschaftlichen Zwecken.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [{ slug: "cannabis-sativa", tokens: ["Cannabis zu medizinischen Zwecken"] }],
  },
  {
    id: "kcang",
    title: "Konsumcannabisgesetz (KCanG)",
    publisher: "Bundesministerium der Justiz",
    url: "https://www.gesetze-im-internet.de/kcang/",
    kind: "official",
    authority: "Gesetz",
    description:
      "Regelt den nichtmedizinischen Umgang mit Cannabis, einschließlich erlaubtem Besitz, Eigenanbau und Anbauvereinigungen.",
    license: "Amtliches Werk, gemeinfrei nach § 5 UrhG",
    mentions: [{ slug: "cannabis-sativa", tokens: ["Cannabis"] }],
  },
  {
    id: "bfarm-btm",
    title: "Bundesopiumstelle – Betäubungsmittel",
    publisher: "Bundesinstitut für Arzneimittel und Medizinprodukte (BfArM)",
    url: "https://www.bfarm.de/DE/Bundesopiumstelle/Betaeubungsmittel/_node.html",
    kind: "official",
    authority: "Behörde",
    description:
      "Behördliche Informationen zu Betäubungsmitteln, Erlaubnissen, Anlagen und Vollzugsfragen in Deutschland.",
    license: "Amtliches Werk, Nutzung nach den Bedingungen des BfArM",
    mentions: [
      { slug: "cannabis-sativa", tokens: ["Cannabis"] },
      { slug: "papaver-somniferum", tokens: ["Opium"] },
    ],
  },
];

export const officialSourcesById = new Map(OFFICIAL_SOURCES.map((source) => [source.id, source]));

export function getOfficialSource(id: string): OfficialSourceDefinition {
  const source = officialSourcesById.get(id);
  if (!source) throw new Error(`Unknown official source: ${id}`);
  return source;
}
