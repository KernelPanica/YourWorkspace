import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
test("Node candidate generator emits four workflows with immutable publication contracts", (t) => {
  const root = mkdtempSync(path.join(os.tmpdir(), "updater-generator-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const script = fileURLToPath(
    new URL("../../scripts/generate-product-workflows.mjs", import.meta.url),
  );
  const result = spawnSync(process.execPath, [script, "--output-root", root], {
    encoding: "utf8",
  });
  assert.equal(result.status, 0, result.stderr);
  for (const product of ["YourTask", "YourSpace", "YourDash", "yourwiki"]) {
    const relative = product + "/.github/workflows/release-candidate.yml";
    const text = readFileSync(path.join(root, relative), "utf8");
    for (const step of text.matchAll(/uses: (\S+)/g)) assert.match(step[1], /@[a-f0-9]{40}$/);
    const [build, publish] = text.split("\n  publish:\n");
    assert.doesNotMatch(build, /packages: write|github.token|secrets\.|docker login/);
    assert.match(publish, /environment: release-candidate/);
    assert.match(publish, /packages: write/);
    assert.doesNotMatch(publish, /actions\/checkout|docker build|docker run/);
    assert.match(publish, /sha256sum --strict -c -[\s\S]*docker image load[\s\S]*docker login[\s\S]*docker push/);
    const workflow = readFileSync(path.join(root, relative), "utf8");
    assert.match(workflow, /workflow_dispatch:/);
    assert.match(workflow, /persist-credentials: false/);
    assert.match(workflow, /packages: write/);
    assert.match(workflow, /Verify image contract and export/);
    assert.match(workflow, /schema_version: 1/);
    assert.ok(workflow.includes('product: "' + product.toLowerCase() + '"'));
    assert.match(workflow, /image: \$image/);
    assert.doesNotMatch(workflow, /@(PRODUCT|PROFILE|INPUTS|ARGS|VALIDATE|ENVS)@/);
  }
});
