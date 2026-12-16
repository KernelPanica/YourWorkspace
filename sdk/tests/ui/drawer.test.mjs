import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Drawer, Disclosure } from "../../packages/ui/dist/index.js";

test("Drawer keeps a labelled modal and caller classes", () => {
  const html = renderToStaticMarkup(h(Drawer, { open:true, title:"Edit", onClose() {}, className:"board",closeLabel:"Close settings" }));
  assert.match(html, /<dialog[^>]+aria-labelledby=/);
  assert.match(html, /yws-dialog yws-drawer board/);
  assert.match(html, /aria-label="Close settings"/);
});
test("Disclosure retains form controls inside the collapsed group", () => {
  const html = renderToStaticMarkup(h(Disclosure, {label:"More"}, h("input", {defaultValue:"Draft"})));
  assert.match(html, /<details class="yws-disclosure"><summary>More<\/summary><input value="Draft"\/><\/details>/);
});
