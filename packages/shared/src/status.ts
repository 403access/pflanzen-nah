import type { LegalStatus, StatusGroup } from "./schemas";

export interface LegalStatusMeta {
  label: string;
  shortLabel: string;
  group: StatusGroup;
  tone: "amber" | "sand" | "rust" | "moss" | "ink" | "slate";
  description: string;
  prescription: boolean;
}

export const LEGAL_STATUS_META: Record<LegalStatus, LegalStatusMeta> = {
  prescription_only: {
    label: "Verschreibungspflichtig",
    shortLabel: "Rx",
    group: "prescription",
    tone: "amber",
    description:
      "In AMVV Anlage 1 genannt. Die Abgabe von Arzneimitteln mit diesen Stoffen oder Pflanzenteilen setzt grundsätzlich eine ärztliche Verschreibung voraus.",
    prescription: true,
  },
  conditionally_prescription_only: {
    label: "Bedingt verschreibungspflichtig",
    shortLabel: "Rx bedingt",
    group: "prescription",
    tone: "sand",
    description:
      "Die Verschreibungspflicht gilt nur für bestimmte Anwendungen, Indikationen oder Zubereitungen. Andere Verwendungen können abweichend geregelt sein.",
    prescription: true,
  },
  narcotic_prescription_only: {
    label: "BtM-verschreibungspflichtig",
    shortLabel: "BtM Rx",
    group: "prescription",
    tone: "rust",
    description:
      "Der pflanzliche Rohstoff ist in BtMG Anlage III genannt. Es handelt sich um ein verkehrsfähiges, verschreibungsfähiges Betäubungsmittel.",
    prescription: true,
  },
  medical_prescription_only: {
    label: "Medizinisch verschreibungspflichtig",
    shortLabel: "MedCanG",
    group: "prescription",
    tone: "moss",
    description:
      "Medizinisches Cannabis nach MedCanG ist verschreibungspflichtig. Der nichtmedizinische Umgang ist separat im CanG geregelt.",
    prescription: true,
  },
  controlled_prohibited: {
    label: "Kontrolliert – nicht verschreibbar",
    shortLabel: "Kontrolliert",
    group: "controlled",
    tone: "ink",
    description:
      "Die Pflanze oder ein enthaltener Stoff steht in BtMG Anlage I. Eine Verschreibung ist nicht möglich; Ausnahmen bestehen nur kraft Gesetzes oder Genehmigung.",
    prescription: false,
  },
  controlled_tradeable: {
    label: "Verkehrsfähig – nicht verschreibbar",
    shortLabel: "Verkehrsfähig",
    group: "controlled",
    tone: "slate",
    description:
      "Die Pflanze steht in BtMG Anlage II. Sie ist verkehrsfähig, aber nicht verschreibbar und unterliegt den Betäubungsmittelvorschriften.",
    prescription: false,
  },
};

export const STATUS_GROUP_META: Record<StatusGroup, { label: string; description: string }> = {
  prescription: {
    label: "Verschreibungspflichtig",
    description:
      "Pflanzen und Pflanzenteile, deren Arzneimittel grundsätzlich nur auf Verschreibung abgegeben werden dürfen.",
  },
  controlled: {
    label: "Kontrolliert",
    description:
      "Betäubungsmittelrechtlich kontrollierte Pflanzen, die nicht verschreibbar sind, aber aus Gründen der Abgrenzung dokumentiert werden.",
  },
};

export function getStatusMeta(status: LegalStatus): LegalStatusMeta {
  return LEGAL_STATUS_META[status];
}

export function getStatusGroup(status: LegalStatus): StatusGroup {
  return LEGAL_STATUS_META[status].group;
}

export function isPrescriptionStatus(status: LegalStatus): boolean {
  return LEGAL_STATUS_META[status].prescription;
}

export function getStatusGroupLabel(group: StatusGroup): string {
  return STATUS_GROUP_META[group].label;
}
