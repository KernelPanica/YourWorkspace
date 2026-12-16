import type { MouseEventHandler, ReactNode } from "react";

export interface BreadcrumbItem {
  id: string;
  label: ReactNode;
  href?: string;
  current?: boolean;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}
export interface BreadcrumbsProps {
  label: string;
  items: readonly BreadcrumbItem[];
  separator?: ReactNode;
  /** For a title rendered separately from its ancestor path. */
  trailingSeparator?: boolean;
  className?: string;
  /** Supply a router Link; ordinary anchors and modified clicks stay native by default. */
  renderLink?: (item: BreadcrumbItem & { href: string }) => ReactNode;
}

/** A labelled hierarchical path. Domain labels, destinations and routing belong to callers. */
export function Breadcrumbs({
  label,
  items,
  separator = "/",
  trailingSeparator = false,
  className,
  renderLink,
}: BreadcrumbsProps) {
  if (!items.length) return null;
  return (
    <nav
      aria-label={label}
      className={["yws-breadcrumbs", className].filter(Boolean).join(" ")}
    >
      <ol
        onFocusCapture={(event) => {
          const list = event.currentTarget,
            target = event.target;
          if (!(target instanceof HTMLElement) || target === list) return;
          const viewport = list.getBoundingClientRect(),
            item = target.getBoundingClientRect();
          if (item.left < viewport.left)
            list.scrollLeft += item.left - viewport.left;
          else if (item.right > viewport.right)
            list.scrollLeft += Math.min(
              item.right - viewport.right,
              item.left - viewport.left,
            );
        }}
      >
        {items.map((item, index) => (
          <li key={item.id}>
            {index > 0 ? <span aria-hidden="true">{separator}</span> : null}
            {item.current || !item.href ? (
              <span aria-current={item.current ? "page" : undefined}>
                {item.label}
              </span>
            ) : renderLink ? (
              renderLink({ ...item, href: item.href })
            ) : (
              <a href={item.href} onClick={item.onClick}>
                {item.label}
              </a>
            )}
          </li>
        ))}
        {trailingSeparator ? <li aria-hidden="true">{separator}</li> : null}
      </ol>
    </nav>
  );
}
