import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import {
  getPagination,
  Pagination,
} from "../../packages/ui/dist/pagination.js";
test("range clamps pages and slice bounds including shrink, zero, last partial and invalid inputs", () => {
  assert.deepEqual(getPagination({ total: 51, pageSize: 50, page: 2 }), {
    page: 2,
    pageSize: 50,
    pageCount: 2,
    start: 50,
    end: 51,
  });
  assert.deepEqual(getPagination({ total: 4, pageSize: 50, page: 8 }), {
    page: 1,
    pageSize: 50,
    pageCount: 1,
    start: 0,
    end: 4,
  });
  assert.deepEqual(getPagination({ total: 0, pageSize: 0, page: NaN }), {
    page: 1,
    pageSize: 1,
    pageCount: 1,
    start: 0,
    end: 0,
  });
  assert.equal(getPagination({ total: 101, pageSize: 25, page: -1 }).page, 1);
  assert.equal(getPagination({ total: 101, pageSize: 100, page: 3 }).page, 2);
});
test("controlled pagination exposes localized native controls and bounded actions", () => {
  const props = {
    page: 1,
    pageSize: 50,
    total: 51,
    onPageChange() {},
    label: "Ticket pages",
    previousLabel: "Previous",
    nextLabel: "Next",
    pageLabel: (page, count) => `Page ${page} of ${count}`,
  };
  const first = renderToStaticMarkup(h(Pagination, props));
  assert.match(first, /aria-label="Ticket pages"/);
  assert.match(first, /Page 1 of 2/);
  assert.match(first, /<button[^>]*disabled[^>]*>Previous/);
  assert.match(first, /aria-live="polite"/);
  const last = renderToStaticMarkup(h(Pagination, { ...props, page: 2 }));
  assert.match(last, /<button[^>]*disabled[^>]*>Next/);
  const pending = renderToStaticMarkup(
    h(Pagination, { ...props, disabled: true }),
  );
  assert.equal((pending.match(/disabled/g) || []).length, 2);
});
