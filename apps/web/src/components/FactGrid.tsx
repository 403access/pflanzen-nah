import type { ReactNode } from "react";

export interface FactItem {
  label: string;
  value: string;
  icon?: ReactNode;
  wide?: boolean;
}

export function FactGrid({ items, columns = 3 }: { items: FactItem[]; columns?: 2 | 3 | 4 }) {
  return (
    <dl className={`fact-grid fact-grid--${columns}`}>
      {items.map((item) => (
        <div className={`fact ${item.wide ? "fact--wide" : ""}`} key={item.label}>
          {item.icon && <span className="fact__icon">{item.icon}</span>}
          <div>
            <dt>{item.label}</dt>
            <dd>{item.value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

export function Fact({ label, value, icon }: FactItem) {
  return (
    <div className="fact">
      {icon && <span className="fact__icon">{icon}</span>}
      <div>
        <dt>{label}</dt>
        <dd>{value}</dd>
      </div>
    </div>
  );
}
