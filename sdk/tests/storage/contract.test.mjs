import assert from 'node:assert/strict';
import {test} from 'node:test';
import {mkdir, mkdtemp, rm, symlink, link, writeFile, chmod, readFile} from 'node:fs/promises';
import {join} from 'node:path';
import {spawn} from 'node:child_process';
import {randomUUID} from 'node:crypto';
import {createServer} from 'node:net';
import {setTimeout as delay} from 'node:timers/promises';
import {LocalStorage} from '../../packages/storage-local/dist/index.js';
import {RcloneStorage} from '../../packages/storage-rclone/dist/index.js';

const limits = {maxBytes: 16, timeoutMs: 2000};
const binary = Uint8Array.of(0, 0x80, 0xff, 10);
const stream = data => new Blob([data]).stream();
const idleStream = () => new ReadableStream();
const contents = async bytes => new Uint8Array(await new Response(bytes).arrayBuffer());

async function fixture(t) {
  const temp = await mkdtemp(new URL('./fixture-', import.meta.url).pathname);
  t.after(() => rm(temp, {recursive: true, force: true}));
  const root = join(temp, 'objects');
  await mkdir(root, {mode: 0o700});
  return {temp, root};
}

function contract(label, create, options = {}) {
  test(label, {skip: options.skip}, async t => {
    const {storage, denied, unavailable, slow} = await create(t);
    await t.test('binary and empty objects are streamed round trip', async () => {
      for (const [key, bytes] of [['object-1', binary], ['empty', new Uint8Array()]]) {
        await storage.put(key, stream(bytes));
        assert.equal((await storage.stat(key)).size, bytes.length);
        assert.deepEqual(await contents(await storage.get(key)), bytes);
      }
    });
    await t.test('missing get is explicit; deleting it twice succeeds', async () => {
      assert.equal(await storage.stat('missing'), null);
      await assert.rejects(storage.get('missing'), {code: 'NOT_FOUND'});
      await storage.delete('object-1');
      await storage.delete('object-1');
      assert.equal(await storage.stat('object-1'), null);
    });
    await t.test('all operations reject path-like and malformed keys', async () => {
      for (const key of ['../escape', 'try/path', '/absolute', 'rclone:object', '%2f', 'bad\\path', '', '🙃']) {
        for (const name of ['get', 'stat', 'delete', 'put']) {
          await assert.rejects(storage[name](key, stream(binary)), {code: 'INVALID_KEY'});
        }
      }
    });
    await t.test('access denial is explicit', denied);
    await t.test('unavailability cannot masquerade as absence', unavailable);
    await t.test('stalled writes hit the deadline', async () => {
      await assert.rejects(slow.put('stalled', idleStream()), error =>
        error.code === 'TIMEOUT' || error.code === 'WRITE_UNCERTAIN' && error.reason === 'TIMEOUT');
    });
    await t.test('oversize is rejected and classified', async () => {
      await assert.rejects(storage.put('big', stream(new Uint8Array(17))), error =>
        error.code === 'TOO_LARGE' || error.code === 'WRITE_UNCERTAIN' && error.reason === 'TOO_LARGE');
    });
  });
}

contract('LocalStorage without an rclone dependency', async t => {
  const {temp,root} = await fixture(t);
  const local = (path = root, timeoutMs = 2000) => new LocalStorage({root: path, ...limits, timeoutMs});
  return {
    storage: local(), slow: local(root, 75),
    denied: async () => {
      const outside = join(temp, 'outside');
      await writeFile(outside, 'outside');
      await symlink(outside, join(root, 'symlink'));
      const storage = local();
      for (const name of ['get', 'stat', 'delete', 'put']) {
        await assert.rejects(storage[name]('symlink', stream(binary)), {code:'ACCESS_DENIED'});
      }
      const hardlink = join(root, 'hardlink');
      await link(outside, hardlink);
      await assert.rejects(storage.get('hardlink'), {code:'ACCESS_DENIED'});
      assert.equal(await readFile(outside, 'utf8'), 'outside');
      await symlink(root, join(temp, 'fake-root'));
      await assert.rejects(local(join(temp, 'fake-root')).stat('empty'), {code:'ACCESS_DENIED'});
      if (process.getuid?.() !== 0) {
        const denied = join(root, 'private');
        await writeFile(denied, 'restricted');
        await chmod(denied, 0);
        await assert.rejects(storage.get('private'), {code:'ACCESS_DENIED'});
      }
    },
    unavailable: async () => assert.rejects(local(join(temp, 'unavailable')).stat('empty'), {code:'UNAVAILABLE'}),
  };
});

async function reservePort() {
  const server = createServer();
  await new Promise((ok, reject) => server.once('error', reject).listen(0, '127.0.0.1', ok));
  const port = server.address().port;
  await new Promise((ok, reject) => server.close(error => error ? reject(error) : ok()));
  return port;
}

contract('RcloneStorage with an actual rclone local remote', async t => {
  const {temp,root} = await fixture(t);
  const config = join(temp, 'rclone.conf');
  const port = await reservePort();
  await writeFile(config, '[fixture]\ntype = alias\nremote = '+root+'\n', {mode:0o600});
  const username = 'fixture';
  const password = randomUUID();
  const origin = 'http://127.0.0.1:'+port;
  const daemon = spawn(process.env.YOURWORKSPACE_TEST_RCLONE, ['rcd', '--config', config, '--rc-addr',
    '127.0.0.1:'+port, '--rc-serve', '--log-level', 'ERROR'], {
    env: {PATH:process.env.PATH, HOME:temp, RCLONE_RC_USER:username, RCLONE_RC_PASS:password},
    stdio:'ignore',
  });
  const closed = new Promise((resolve, reject) => {daemon.once('close', resolve);daemon.once('error', reject);});
  void closed.catch(() => {});
  t.after(async () => {daemon.kill();await closed;});
  let ready = false;
  for (let attempt = 0; attempt < 50 && !ready; attempt++) {
    await delay(50);
    try {
      ready = (await fetch(origin+'/core/version', {method:'POST',
        headers:{authorization:'Basic '+Buffer.from(username+':'+password).toString('base64')},
        signal:AbortSignal.timeout(300)})).ok;
    } catch { /* Wait for this isolated fixture. */ }
  }
  assert.equal(ready, true, 'rclone RC should become ready');
  const remote = (overrides = {}) => new RcloneStorage({origin, remote:'fixture', root:'bucket', username, password, ...limits, ...overrides});
  return {
    storage: remote(), slow: remote({timeoutMs:100}),
    denied: async () => assert.rejects(remote({password:'incorrect-fixture-password'}).stat('empty'), {code:'ACCESS_DENIED'}),
    unavailable: async () => {
      await assert.rejects(remote({remote:'missing-fixture'}).stat('empty'), {code:'UNAVAILABLE'});
      await assert.rejects(remote({remote:'missing-fixture'}).get('empty'), {code:'UNAVAILABLE'});
    },
  };
}, {skip: !process.env.YOURWORKSPACE_TEST_RCLONE && 'set YOURWORKSPACE_TEST_RCLONE to the rclone binary'});
