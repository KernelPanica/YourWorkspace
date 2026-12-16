import { useId, type ReactNode } from "react";
import { Banner, Button, TextField } from "./index.js";

export interface CollectionViewProps {
  label: string;
  search: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    id?: string;
  };
  filters?: ReactNode;
  actions?: ReactNode;
  summary?: ReactNode;
  state?: {
    kind: "loading" | "empty" | "error";
    title: string;
    description?: string;
  };
  onRetry?: () => void;
  retryLabel?: string;
  children?: ReactNode;
  className?: string;
}
/** Controlled collection shell. Products retain filtering, authorization and request lifecycles. */
export function CollectionView({
  label,
  search,
  filters,
  actions,
  summary,
  state,
  onRetry,
  retryLabel = "Retry",
  children,
  className,
}: CollectionViewProps) {
  const id = useId();
  return (
    <section
      className={["yws-collection-view", className].filter(Boolean).join(" ")}
      aria-label={label}
      aria-busy={state?.kind === "loading" || undefined}
    >
      <div className="yws-collection-toolbar" role="search" aria-label={label}>
        <TextField
          id={search.id}
          type="search"
          label={search.label}
          value={search.value}
          onChange={(event) => search.onChange(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape" && search.value) {
              event.preventDefault();
              event.stopPropagation();
              search.onChange("");
            }
          }}
        />
        {filters ? (
          <div className="yws-collection-filters">{filters}</div>
        ) : null}
        {actions ? (
          <div className="yws-collection-actions">{actions}</div>
        ) : null}
      </div>
      {state?.kind === "error" ? (
        <Banner
          tone="error"
          title={state.title}
          description={state.description}
          actions={
            onRetry ? (
              <Button onClick={onRetry}>{retryLabel}</Button>
            ) : undefined
          }
        />
      ) : state ? (
        <div
          className={`yws-collection-state yws-collection-state--${state.kind}`}
          role="status"
          aria-labelledby={id}
        >
          <strong id={id}>{state.title}</strong>
          {state.description ? <p>{state.description}</p> : null}
        </div>
      ) : (
        <>
          {summary != null ? (
            <p className="yws-collection-summary" role="status">
              {summary}
            </p>
          ) : null}
          <div className="yws-collection-content">{children}</div>
        </>
      )}
    </section>
  );
}
