import { LEGAL_STATUS_META, type LegalStatus } from "@pflanzen-nah/shared";
import { BadgeCheck, LockKeyhole, ShieldAlert, ShieldCheck } from "lucide-react";

const ICONS: Record<LegalStatus, typeof ShieldCheck> = {
  prescription_only: ShieldCheck,
  conditionally_prescription_only: BadgeCheck,
  narcotic_prescription_only: ShieldAlert,
  medical_prescription_only: BadgeCheck,
  controlled_prohibited: LockKeyhole,
  controlled_tradeable: LockKeyhole,
};

export function StatusBadge({
  status,
  compact = false,
  size = "md",
}: {
  status: LegalStatus;
  compact?: boolean;
  size?: "sm" | "md";
}) {
  const meta = LEGAL_STATUS_META[status];
  const Icon = ICONS[status];
  return (
    <span
      className={`status-badge status-badge--${meta.tone} status-badge--${size}`}
      title={meta.description}
    >
      <Icon size={size === "sm" ? 13 : 15} aria-hidden="true" />
      <span>{compact ? meta.shortLabel : meta.label}</span>
    </span>
  );
}

export function StatusDot({ status }: { status: LegalStatus }) {
  const meta = LEGAL_STATUS_META[status];
  return <span className={`status-dot status-dot--${meta.tone}`} aria-hidden="true" />;
}
