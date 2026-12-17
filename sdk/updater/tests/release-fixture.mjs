import { createHash } from 'node:crypto';
import { gzipSync } from 'node:zlib';
const tag = 'build-123456789abc-42-1';
const commit = '123456789abc' + 'd'.repeat(28);
const hash = data => createHash('sha256').update(data).digest('hex');
const config = { product: 'yourdash', variant: 'standalone', repository: 'https://github.com/KernelPanica/YourDash' };
function fixture(c = config) {
  const archive = gzipSync(Buffer.from('a verified application archive'));
  const buffers = new Map();
  const asset = (id, name, data) => {
    data = Buffer.isBuffer(data) ? data : Buffer.from(data);
    buffers.set(id, data);
    return { id, name, size: data.length, digest: `sha256:${hash(data)}`, state: 'uploaded' };
  };
  const image = `ghcr.io/kernelpanica/${c.product}:${tag}-${c.variant}`;
  const images = [{ variant: c.variant, tag: image, image: `ghcr.io/kernelpanica/${c.product}@sha256:${'a'.repeat(64)}`, commit }];
  const release = { tag_name: tag, draft: false, prerelease: false, target_commitish: commit, body: 'Release notes', assets: [
    asset(1, `${c.product}-${c.variant}.tar.gz`, archive),
    asset(2, 'SHA256SUMS', `${hash(archive)}  ${c.product}-${c.variant}.tar.gz\n`),
    asset(3, 'images.json', JSON.stringify(images)),
  ] };
  const calls = [];
  const fetcher = async (url, options) => {
    calls.push({ url, options });
    if (url.endsWith(`/releases/tags/${tag}`)) return Response.json(release);
    if (url.endsWith(`/commits/${tag}`)) return Response.json({ sha: commit });
    const id = Number(url.split('/').at(-1));
    if (buffers.has(id)) return new Response(buffers.get(id));
    throw new Error('Unexpected request');
  };
  return { archive, buffers, release, images, image, calls, fetcher };
}
export {fixture,tag,commit,hash,config};
