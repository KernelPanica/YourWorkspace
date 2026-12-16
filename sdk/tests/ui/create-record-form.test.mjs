import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Button, CreateRecordForm, OptionPicker } from "../../packages/ui/dist/index.js";

test("create form composes labelled fields, controlled draft, pending and error semantics", () => {
  const html = renderToStaticMarkup(h(CreateRecordForm, {label:"Create ticket", pending:true, error:"Network unavailable. Retry.", titleField:{label:"Title",value:"Keep this draft",onChange(){}}, selectors:h(OptionPicker,{label:"Type",value:"bug",onChange(){},options:[{value:"bug",label:"Bug",icon:h("span",null,"◆")}]}), actions:h(Button,{type:"submit",loading:true},"Create") }));
  assert.match(html,/aria-label="Create ticket"/);
  assert.match(html,/aria-busy="true"/);
  assert.match(html,/<fieldset[^>]*disabled/);
  assert.match(html,/value="Keep this draft"/);
  assert.match(html,/role="alert"/);
  assert.match(html,/role="combobox"/);
  assert.match(html,/aria-expanded="false"/);
  assert.match(html,/yws-option-picker-icon/);
});
test("empty picker is disabled and labels its fallback", () => {
  const html = renderToStaticMarkup(h(OptionPicker,{label:"Space",value:"",onChange(){},options:[],emptyLabel:"No permitted spaces"}));
  assert.match(html,/disabled/);
  assert.match(html,/No permitted spaces/);
  assert.match(html,/aria-labelledby/);
});
