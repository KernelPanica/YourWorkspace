import { useCallback, useEffect, useState } from "react";
import { Button } from "./index.js";

export interface PaginationInput {
  total: number;
  pageSize: number;
  page: number;
}
/** Slice offsets are zero-based; pages are one-based, including an empty collection. */
export function getPagination({ total, pageSize, page }: PaginationInput) {
  const size = Number.isFinite(pageSize)
    ? Math.max(1, Math.floor(pageSize))
    : 1;
  const count = Number.isFinite(total) ? Math.max(0, Math.floor(total)) : 0;
  const pageCount = Math.max(1, Math.ceil(count / size));
  const current = Math.max(
    1,
    Math.min(pageCount, Number.isFinite(page) ? Math.floor(page) : 1),
  );
  const start = (current - 1) * size;
  return {
    page: current,
    pageSize: size,
    pageCount,
    start,
    end: Math.min(count, start + size),
  };
}
export function usePagination<T>({
  items,
  pageSize = 20,
  initialPage = 1,
}: {
  items: readonly T[];
  pageSize?: number;
  initialPage?: number;
}) {
  const [requested, setRequested] = useState(initialPage);
  const range = getPagination({
    total: items.length,
    pageSize,
    page: requested,
  });
  // Commit the clamp so later growth cannot resurrect a page removed by a filter.
  useEffect(() => {
    setRequested(
      (current) =>
        getPagination({ total: items.length, pageSize, page: current }).page,
    );
  }, [items.length, pageSize]);
  const setPage = useCallback(
    (page: number) =>
      setRequested(getPagination({ total: items.length, pageSize, page }).page),
    [items.length, pageSize],
  );
  return { ...range, pageItems: items.slice(range.start, range.end), setPage };
}
export interface PaginationProps extends PaginationInput {
  onPageChange: (page: number) => void;
  label: string;
  previousLabel: string;
  nextLabel: string;
  pageLabel: (page: number, pageCount: number) => string;
  disabled?: boolean;
  className?: string;
}
/** Controlled navigation for client slices or server page/offset endpoints. */
export function Pagination({
  page,
  pageSize,
  total,
  onPageChange,
  label,
  previousLabel,
  nextLabel,
  pageLabel,
  disabled,
  className,
}: PaginationProps) {
  const range = getPagination({ page, pageSize, total });
  return (
    <nav
      className={["yws-pagination", className].filter(Boolean).join(" ")}
      aria-label={label}
    >
      <Button
        variant="secondary"
        disabled={disabled || range.page === 1}
        onClick={() => onPageChange(range.page - 1)}
      >
        {previousLabel}
      </Button>
      <span aria-live="polite" aria-atomic="true">
        {pageLabel(range.page, range.pageCount)}
      </span>
      <Button
        variant="secondary"
        disabled={disabled || range.page === range.pageCount}
        onClick={() => onPageChange(range.page + 1)}
      >
        {nextLabel}
      </Button>
    </nav>
  );
}
