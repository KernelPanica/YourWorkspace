import { createHash } from 'node:crypto';
import { open, unlink } from 'node:fs/promises';
import { isAbsolute } from 'node:path';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const REPOSITORIES = Object.freeze({ yourwiki: 'yourwiki', yourtask: 'YourTask', yourdash: 'YourDash', yourspace: 'YourSpace' });
const VARIANTS = new Set(['standalone', 'space-dependant', 'full-workspace']);
const BUILD = /^build-([0-9a-f]{12})-([1-9][0-9]*)-([1-9][0-9]*)$/;
const SHA = /^[0-9a-f]{64}$/;
const MAX_ARCHIVE = 2 * 1024 ** 3;
const MAX_METADATA = 2 * 1024 ** 2;
const REDIRECT_HOSTS = new Set(['api.github.com', 'github.com', 'release-assets.githubusercontent.com', 'objects.githubusercontent.com']);
const assert = (condition, message) => { if (!condition) throw new Error(message); };

// Follow redirects ourselves: a private repository token must never reach asset storage.
async function request(url, token, accept, timeout) {
  const signal = AbortSignal.timeout(timeout);
  for (let redirects = 0; redirects <= 5; redirects++) {
    const target = new URL(url);
    assert(target.protocol === 'https:' && !target.username && !target.password && !target.port && REDIRECT_HOSTS.has(target.hostname), 'Unsafe GitHub download URL');
    const headers = { Accept: accept, 'User-Agent': 'YourWorkspace-Updater', 'X-GitHub-Api-Version': '2022-11-28' };
    if (token && target.origin === 'https://api.github.com') headers.Authorization = `Bearer ${token}`;
    let response;
    try { response = await fetch(target.href, { headers, redirect: 'manual', signal }); }
    catch { throw new Error('GitHub request failed or timed out'); }
    if ([301, 302, 303, 307, 308].includes(response.status)) {
      const location = response.headers.get('location');
      await response.body?.cancel();
      assert(location && redirects < 5, 'Invalid or excessive GitHub redirects');
      url = new URL(location, target).href;
      continue;
    }
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error(`GitHub request failed (HTTP ${response.status})`);
    }
    assert(response.body, 'Empty GitHub response');
    return response;
  }
}

async function bytes(url, token, accept, limit) {
  const response = await request(url, token, accept, 30_000);
  const chunks = [];
  let length = 0;
  try {
    for await (const chunk of response.body) {
      length += chunk.length;
      if (length > limit) throw new Error('GitHub metadata exceeds size limit');
      chunks.push(Buffer.from(chunk));
    }
  } catch {
    throw new Error('GitHub metadata stream failed or exceeded size limit');
  }
  return Buffer.concat(chunks, length);
}
async function json(url, token) {
  const raw = await bytes(url, token, 'application/vnd.github+json', MAX_METADATA);
  try { return JSON.parse(raw.toString('utf8')); }
  catch { throw new Error('Invalid GitHub JSON metadata'); }
}
function digest(asset) {
  assert(typeof asset.digest === 'string' && /^sha256:[0-9a-f]{64}$/.test(asset.digest), 'Missing or invalid GitHub asset digest');
  return asset.digest.slice(7);
}
function checkAsset(asset, limit) {
  assert(Number.isSafeInteger(asset.id) && asset.id > 0 && asset.state === 'uploaded', 'Invalid GitHub release asset');
  assert(Number.isSafeInteger(asset.size) && asset.size > 0 && asset.size <= limit, 'Invalid GitHub asset size');
  digest(asset);
}
async function assetBytes(asset, api, token, limit) {
  checkAsset(asset, limit);
  const raw = await bytes(`${api}/releases/assets/${asset.id}`, token, 'application/octet-stream', limit);
  assert(raw.length === asset.size, 'GitHub asset size mismatch');
  assert(createHash('sha256').update(raw).digest('hex') === digest(asset), 'GitHub asset SHA256 mismatch');
  return raw;
}

async function context(c) {
  assert(c && Object.hasOwn(REPOSITORIES, c.product) && VARIANTS.has(c.variant), 'Invalid release product or variant');
  const repository = `https://github.com/KernelPanica/${REPOSITORIES[c.product]}`;
  assert(c.repository === repository, 'Repository does not match product');
  let token = process.env.GITHUB_TOKEN?.trim() || '';
  if (c.token_file !== undefined) {
    assert(typeof c.token_file === 'string' && isAbsolute(c.token_file), 'Token file must be an absolute path');
    const handle = await open(c.token_file, 'r');
    try {
      assert((await handle.stat()).size <= 16_384, 'Token file is too large');
      token = (await handle.readFile('utf8')).trim();
    } finally { await handle.close(); }
  }
  assert(!/[\r\n\x00]/.test(token) && token.length <= 16_384, 'Invalid GitHub token');
  const api = `https://api.github.com/repos/KernelPanica/${REPOSITORIES[c.product]}`;
  return { api, token };
}

/** Resolve a stable build and return verified metadata plus a streaming archive downloader. */
export async function getRelease(c, tag) {
  const { api, token } = await context(c);
  let release;
  if (tag === undefined || tag === 'latest') {
    release = await json(`${api}/releases/latest`, token);
    tag = release.tag_name;
  }
  assert(typeof tag === 'string' && BUILD.test(tag), 'Invalid stable build tag');
  release ??= await json(`${api}/releases/tags/${encodeURIComponent(tag)}`, token);
  return verifyRelease(c, { api, token }, tag, release);
}

// The list endpoint already includes asset metadata. Only a matching image
// needs its commit and archive checksums resolved before we trust its tag.
async function verifyRelease(c, { api, token }, tag, release, wantedDigest) {
  assert(release.tag_name === tag && release.draft === false && release.prerelease === false, 'Release is not the requested stable build');
  assert(Array.isArray(release.assets), 'Missing release assets');
  const find = (name) => {
    const matches = release.assets.filter(a => a && a.name === name);
    assert(matches.length === 1, `Missing or duplicate release asset: ${name}`);
    return matches[0];
  };
  const archiveName = `${c.product}-${c.variant}.tar.gz`;
  const archive = find(archiveName);
  checkAsset(archive, MAX_ARCHIVE);
  const imageBytes = await assetBytes(find('images.json'), api, token, 64 * 1024);
  let images;
  try { images = JSON.parse(imageBytes.toString('utf8')); }
  catch { throw new Error('Invalid images.json JSON metadata'); }
  assert(Array.isArray(images), 'Invalid image manifest');
  const variants = images.filter(item => item && item.variant === c.variant);
  assert(variants.length === 1, 'Missing or duplicate product variant image');
  const selected = variants[0];
  const image = `ghcr.io/kernelpanica/${c.product}:${tag}-${c.variant}`;
  assert(selected.tag === image, 'Image tag does not match product, build and variant');
  assert(typeof selected.image === 'string' && new RegExp(`^ghcr\\.io/kernelpanica/${c.product}@sha256:[0-9a-f]{64}$`).test(selected.image), 'Invalid immutable image digest');

  if (wantedDigest && selected.image !== wantedDigest) return null;
  const commit = await json(`${api}/commits/${encodeURIComponent(tag)}`, token);
  assert(typeof commit.sha === 'string' && /^[0-9a-f]{40}$/.test(commit.sha) && commit.sha.startsWith(BUILD.exec(tag)[1]), 'Release commit does not match build tag');
  if (/^[0-9a-f]{40}$/.test(release.target_commitish)) assert(release.target_commitish === commit.sha, 'Release target commit mismatch');
  assert(selected.commit === commit.sha, 'Image commit does not match release');
  const sums = (await assetBytes(find('SHA256SUMS'), api, token, 64 * 1024)).toString('utf8');
  const hashes = sums.split(/\r?\n/).filter(Boolean).map(line => /^([0-9a-f]{64}) [ *](.+)$/.exec(line));
  assert(hashes.every(Boolean), 'Invalid SHA256SUMS');
  const matching = hashes.filter(row => row[2] === archiveName);
  assert(matching.length === 1 && SHA.test(matching[0][1]), 'Missing or duplicate archive checksum');
  const sha256 = matching[0][1];
  assert(sha256 === digest(archive), 'SHA256SUMS and GitHub asset digest disagree');
  return {
    tag, body: typeof release.body === 'string' ? release.body : '', image, digestRef: selected.image, sha256,
    async download(destination) {
      assert(typeof destination === 'string' && isAbsolute(destination), 'Download destination must be an absolute path');
      const file = await open(destination, 'wx', 0o600);
      try {
        const response = await request(`${api}/releases/assets/${archive.id}`, token, 'application/octet-stream', 15 * 60_000);
        const hash = createHash('sha256');
        let size = 0;
        let prefix = Buffer.alloc(0);
        const verify = new Transform({ transform(chunk, encoding, callback) {
          size += chunk.length;
          if (size > archive.size || size > MAX_ARCHIVE) return callback(new Error('Archive exceeds declared size'));
          if (prefix.length < 2) prefix = Buffer.concat([prefix, chunk]).subarray(0, 2);
          hash.update(chunk);
          callback(null, chunk);
        } });
        try {
          await pipeline(Readable.fromWeb(response.body), verify, file.createWriteStream());
        } catch {
          throw new Error('Archive stream failed, timed out, or exceeded declared size');
        }
        assert(size === archive.size, 'Archive size mismatch');
        assert(prefix[0] === 0x1f && prefix[1] === 0x8b, 'Archive is not gzip');
        assert(hash.digest('hex') === sha256, 'Archive SHA256 mismatch');
        return destination;
      } catch (error) {
        await file.close().catch(() => {});
        await unlink(destination).catch(() => {});
        throw error;
      }
    },
  };
}

/** Find the stable release corresponding to a running immutable image digest. */
export async function resolveInstalled(c, digestRef) {
  const { api, token } = await context(c);
  assert(typeof digestRef === 'string' && new RegExp(`^ghcr\\.io/kernelpanica/${c.product}@sha256:[0-9a-f]{64}$`).test(digestRef), 'Invalid installed image digest');
  const releases = await json(`${api}/releases?per_page=20`, token);
  assert(Array.isArray(releases), 'Invalid GitHub releases metadata');
  for (const release of releases.slice(0, 20)) {
    if (!release || release.draft !== false || release.prerelease !== false || !BUILD.test(release.tag_name)) continue;
    if (!Array.isArray(release.assets) || !release.assets.some(asset => asset?.name === `${c.product}-${c.variant}.tar.gz`)) continue;
    // Resolve each candidate through the same integrity checks used for downloads.
    const candidate = await verifyRelease(c, { api, token }, release.tag_name, release, digestRef);
    if (candidate) return candidate.tag;
  }
  throw new Error('Installed image digest is unknown in the last 20 published releases');
}
