import test from 'node:test';
import assert from 'node:assert/strict';
import {fixture,tag,commit,hash,config} from './release-fixture.mjs';
import { mkdtemp, readFile, writeFile, rm, stat } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { getRelease, resolveInstalled } from '../github.mjs';

async function using(t, f, run) {
  const original = globalThis.fetch;
  const token = process.env.GITHUB_TOKEN;
  delete process.env.GITHUB_TOKEN;
  globalThis.fetch = f.fetcher;
  const directory = await mkdtemp(join(tmpdir(), 'updater-github-'));
  try { await run(directory); }
  finally {
    globalThis.fetch = original;
    if (token === undefined) delete process.env.GITHUB_TOKEN;
    else process.env.GITHUB_TOKEN = token;
    await rm(directory, { recursive: true, force: true });
  }
}

test('all four products and variants resolve exact immutable build tags', async t => {
  for (const [product, repo] of Object.entries({ yourwiki: 'yourwiki', yourtask: 'YourTask', yourdash: 'YourDash', yourspace: 'YourSpace' })) {
    for (const variant of ['standalone', 'space-dependant', 'full-workspace']) {
      const c = { product, variant, repository: `https://github.com/KernelPanica/${repo}` };
      const f = fixture(c);
      await using(t, f, async () => {
        const result = await getRelease(c, tag);
        assert.equal(result.image, f.image);
        assert.equal(result.sha256, hash(f.archive));
        assert.equal(result.body, 'Release notes');
      });
    }
  }
});

test('private asset redirects strip token and stream output into exclusive destination', async t => {
  const f = fixture();
  const direct = f.fetcher;
  f.fetcher = async (url, options) => {
    if (url.endsWith('/releases/assets/1')) {
      f.calls.push({ url, options });
      return new Response(null, { status: 302, headers: { location: 'https://release-assets.githubusercontent.com/private/archive?signature=secret' } });
    }
    if (url.startsWith('https://release-assets.githubusercontent.com/')) {
      f.calls.push({ url, options });
      let offset = 0;
      return new Response(new ReadableStream({ pull(controller) {
        if (offset >= f.archive.length) return controller.close();
        controller.enqueue(f.archive.subarray(offset, ++offset));
      } }));
    }
    return direct(url, options);
  };
  await using(t, f, async directory => {
    const tokenFile = join(directory, 'token');
    await writeFile(tokenFile, 'private-test-token\n');
    process.env.GITHUB_TOKEN = 'overridden-environment-token';
    const result = await getRelease({ ...config, token_file: tokenFile }, tag);
    const output = join(directory, 'release.tar.gz');
    assert.equal(await result.download(output), output);
    assert.deepEqual(await readFile(output), f.archive);
    assert.equal((await stat(output)).mode & 0o777, 0o600);
    for (const call of f.calls) {
      assert.equal(call.options.redirect, 'manual');
      assert.ok(call.options.signal instanceof AbortSignal);
      assert.equal(call.options.headers.Authorization, call.url.startsWith('https://api.github.com/') ? 'Bearer private-test-token' : undefined);
    }
    await assert.rejects(result.download(output), { code: 'EEXIST' });
    assert.deepEqual(await readFile(output), f.archive);
  });
});

for (const corruption of ['checksum', 'truncated', 'oversized', 'not-gzip']) {
  test(`rejects ${corruption} archive and removes incomplete file`, async t => {
    const f = fixture();
    await using(t, f, async directory => {
      const result = await getRelease(config, tag);
      const bad = Buffer.from(f.archive);
      if (corruption === 'checksum') bad[bad.length - 1] ^= 1;
      if (corruption === 'not-gzip') { bad[0] = 0; bad[1] = 0; }
      f.buffers.set(1, corruption === 'truncated' ? bad.subarray(0, -1) : corruption === 'oversized' ? Buffer.concat([bad, Buffer.from('x')]) : bad);
      const output = join(directory, 'release.tar.gz');
      await assert.rejects(result.download(output), /Archive/);
      await assert.rejects(stat(output), { code: 'ENOENT' });
    });
  });
}

test('rejects mismatched release commit, unstable tags and wrong product repository', async t => {
  const f = fixture();
  await using(t, f, async () => {
    for (const invalid of ['v1.2.3', `${tag}-rc`, 'build-123456789abc-0-1']) await assert.rejects(getRelease(config, invalid), /stable build/);
    await assert.rejects(getRelease({ ...config, repository: 'https://github.com/attacker/YourDash' }, tag), /Repository/);
    await assert.rejects(getRelease({ ...config, product: 'YourDash' }, tag), /product/);
    f.release.target_commitish = 'a'.repeat(40);
    await assert.rejects(getRelease(config, tag), /commit mismatch/);
    f.release.target_commitish = commit;
    f.release.prerelease = true;
    await assert.rejects(getRelease(config, tag), /stable build/);
  });
});

test('rejects metadata corruption, checksum disagreements, duplicate and oversized assets', async t => {
  for (const mutation of [
    f => f.buffers.set(3, Buffer.from('[]')),
    f => { f.release.assets[0].digest = `sha256:${'b'.repeat(64)}`; },
    f => f.release.assets.push(f.release.assets[0]),
    f => { f.release.assets[0].size = 3 * 1024 ** 3; },
    f => { f.release.assets[0].digest = null; },
  ]) {
    const f = fixture();
    mutation(f);
    await using(t, f, async () => { await assert.rejects(getRelease(config, tag), /mismatch|disagree|duplicate|size|digest/); });
  }
});

test('rejects mismatched image product, variant, commit and build even with valid metadata digest', async t => {
  for (const mutation of [
    images => { images[0].tag = images[0].tag.replace('yourdash', 'yourwiki'); },
    images => { images[0].variant = 'full-workspace'; },
    images => { images[0].commit = 'f'.repeat(40); },
    images => { images[0].tag = images[0].tag.replace('-42-', '-43-'); },
  ]) {
    const f = fixture();
    mutation(f.images);
    const raw = Buffer.from(JSON.stringify(f.images));
    f.buffers.set(3, raw);
    Object.assign(f.release.assets[2], { size: raw.length, digest: `sha256:${hash(raw)}` });
    await using(t, f, async () => { await assert.rejects(getRelease(config, tag), /Image|image/); });
  }
});

test('blocks unsafe redirects and sanitizes network errors', async t => {
  const f = fixture();
  f.fetcher = async () => new Response(null, { status: 302, headers: { location: 'https://evil.example/token' } });
  await using(t, f, async () => { await assert.rejects(getRelease(config, tag), /Unsafe/); });
  f.fetcher = async () => { throw new Error('private-test-token https://signed.example/secret'); };
  await using(t, f, async () => {
    process.env.GITHUB_TOKEN = 'private-test-token';
    await assert.rejects(getRelease(config, tag), error => error.message === 'GitHub request failed or timed out');
  });
});

test('latest resolves a stable build and returns image digest reference', async t => {
  const f = fixture();
  const direct = f.fetcher;
  f.fetcher = async (url, options) => url.endsWith('/releases/latest') ? Response.json(f.release) : direct(url, options);
  await using(t, f, async () => {
    for (const requested of [undefined, 'latest']) {
      const result = await getRelease(config, requested);
      assert.equal(result.tag, tag);
      assert.equal(result.digestRef, f.images[0].image);
    }
    f.release.tag_name = 'v1.0.0';
    await assert.rejects(getRelease(config), /stable build/);
  });
});

test('resolves installed digest within bounded published releases and fails for unknown digest', async t => {
  const f = fixture();
  const direct = f.fetcher;
  f.fetcher = async (url, options) => {
    if (url.endsWith('/releases?per_page=20')) return Response.json([
      { ...f.release, draft: true }, { ...f.release, prerelease: true },
      { ...f.release, tag_name: 'v1.0.0' }, f.release,
    ]);
    return direct(url, options);
  };
  await using(t, f, async () => {
    assert.equal(await resolveInstalled(config, f.images[0].image), tag);
    await assert.rejects(resolveInstalled(config, `ghcr.io/kernelpanica/yourdash@sha256:${'b'.repeat(64)}`), /unknown/);
    await assert.rejects(resolveInstalled(config, f.images[0].image.replace('yourdash', 'yourwiki')), /Invalid installed/);
  });
});

test('installed lookup reuses the release list and fully verifies only a matching digest', async t => {
  const f = fixture();
  const direct = f.fetcher;
  let requests = 0;
  f.fetcher = async (url, options) => {
    requests++;
    if (url.endsWith('/releases?per_page=20')) return Response.json(Array(20).fill(f.release));
    if (url.includes('/releases/tags/')) assert.fail('unnecessary release metadata fetch');
    return direct(url, options);
  };
  await using(t, f, async () => {
    await assert.rejects(resolveInstalled(config, f.images[0].image.replace(/a{64}$/, 'b'.repeat(64))), /unknown/);
    assert.equal(requests, 21);
    requests = 0;
    assert.equal(await resolveInstalled(config, f.images[0].image), tag);
    assert.equal(requests, 4);
    f.buffers.get(2)[0] ^= 1;
    await assert.rejects(resolveInstalled(config, f.images[0].image), /SHA256 mismatch/);
    f.buffers.get(3)[0] ^= 1;
    await assert.rejects(resolveInstalled(config, f.images[0].image), /SHA256 mismatch/);
  });
});
