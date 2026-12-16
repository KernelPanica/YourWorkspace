import type { ReactNode } from "react";

export interface ObjectHeaderProps {
  title: ReactNode;
  metadata?: ReactNode;
  actions?: ReactNode;
  level?: 1 | 2;
  className?: string;
}

/** Present the primary object first; the product supplies its identity and permitted actions. */
export function ObjectHeader({ title, metadata, actions, level = 1, className }: ObjectHeaderProps) {
  const Heading = level === 1 ? "h1" : "h2";
  return (
    <header className={["yws-object-heading", className].filter(Boolean).join(" ")}>
      <div>
        <Heading className="yws-object-title">{title}</Heading>
        {metadata != null && <div className="yws-object-meta">{metadata}</div>}
      </div>
      {actions != null && <div className="yws-object-actions">{actions}</div>}
    </header>
  );
}
