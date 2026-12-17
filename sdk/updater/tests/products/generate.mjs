#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const [product, destination, ...extra] = process.argv.slice(2);
const products = ['yourspace', 'yourtask', 'yourwiki', 'yourdash'];
if (!products.includes(product) || !destination || extra.length) {
  console.error('Usage: node generate.mjs <yourspace|yourtask|yourwiki|yourdash> <destination>');
  process.exit(2);
}
const dir = resolve(destination);
const common = { image: '${YWS_IMAGE_REF:?Set YWS_IMAGE_REF}', restart: 'no', volumes: [] };
const env = {
  yourspace: { YOURSPACE_PUBLIC_URL: 'http://127.0.0.1:3200', YOURSPACE_DATA_KEY: Buffer.alloc(32, 1).toString('base64'), YOURSPACE_BACKUP_KEY: Buffer.alloc(32, 2).toString('base64'), YOURSPACE_DATABASE_TYPE: 'integrated', YOURSPACE_SESSION_TYPE: 'integrated' },
  yourtask: { YOURTASK_PUBLIC_URL: 'https://task.invalid', YOURTASK_PROFILE: 'production', YOURTASK_SECRET_KEY: 'fixture-secret-key-not-for-production-12345', YOURTASK_AUTH_PROVIDER: 'external', YOURTASK_OIDC_ISSUER: 'https://identity.invalid', YOURTASK_OIDC_CLIENT_ID: 'fixture', YOURTASK_OIDC_CLIENT_SECRET: 'fixture', YOURTASK_DATABASE_TYPE: 'integrated', YOURTASK_DATABASE_PATH: '/data/yourtask.db', YOURTASK_SESSION_TYPE: 'integrated', YOURTASK_ATTACHMENTS_PATH: '/data/attachments' },
  yourwiki: { YOURWIKI_AUTH_MODE: 'yourspace', YOURWIKI_PUBLIC_URL: 'http://127.0.0.1:3100', YOURWIKI_DATABASE_TYPE: 'integrated', YOURWIKI_SESSION_TYPE: 'integrated' },
  yourdash: { YOURDASH_ORIGIN: 'http://127.0.0.1:3400', OIDC_ISSUER: 'http://127.0.0.1:3451', OIDC_CLIENT_ID: 'fixture', OIDC_CLIENT_SECRET: 'fixture', YOURDASH_FIRST_ADMIN_SUB: 'fixture-admin', YOURDASH_DATABASE_TYPE: 'integrated', YOURDASH_SESSION_TYPE: 'integrated', YOURDASH_DATA_DIRECTORY: '/var/lib/yourdash' },
};
const paths = { yourspace: '/data', yourtask: '/data', yourwiki: '/data', yourdash: '/var/lib/yourdash' };
const service = { ...common, environment: env[product], volumes: [`data:${paths[product]}`] };
if (product === 'yourwiki') {
  service.command = ['web'];
  service.volumes.push('./fixture-admin.json:/fixture-admin.json:ro');
  service.healthcheck = { test: ['CMD', 'node', '-e', "fetch('http://127.0.0.1:3100/ready/').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"], interval: '5s', timeout: '3s', retries: 20, start_period: '10s' };
}
if (product === 'yourdash') {
  service.volumes.push('./fixture-oidc.cjs:/fixture-oidc.cjs:ro');
  service.command = ['/bin/sh', '-c', `node /fixture-oidc.cjs & node -e "let n=0; const probe=()=>fetch('http://127.0.0.1:3451/.well-known/openid-configuration').then(r=>{if(!r.ok)throw Error()}).catch(()=>{if(++n>50)process.exit(1);setTimeout(probe,100)});probe()" && exec node dist/standalone/index.mjs`];
}
const compose = { services: { [product]: service }, volumes: { data: {} } };
await mkdir(dir, { recursive: true });
await writeFile(resolve(dir, 'compose.yaml'), JSON.stringify(compose, null, 2) + '\n', { flag: 'wx' });
await writeFile(resolve(dir, 'updater-image.json'), '{"services":{}}\n', { flag: 'wx' });
if (product === 'yourwiki') await writeFile(resolve(dir, 'fixture-admin.json'), JSON.stringify({ publicUrl: 'http://127.0.0.1:3100', username: 'fixture', displayName: 'Fixture Admin', issuer: 'https://identity.invalid', subject: 'fixture-admin' }) + '\n', { flag: 'wx' });
if (product === 'yourdash') await writeFile(resolve(dir, 'fixture-oidc.cjs'), `const http = require('node:http');
const issuer = 'http://127.0.0.1:3451';
http.createServer((req, res) => {
  if (req.url !== '/.well-known/openid-configuration') { res.writeHead(404); return res.end(); }
  res.writeHead(200, {'content-type': 'application/json'});
  res.end(JSON.stringify({ issuer, authorization_endpoint: issuer + '/authorize', token_endpoint: issuer + '/token', jwks_uri: issuer + '/jwks', userinfo_endpoint: issuer + '/userinfo' }));
}).listen(3451, '127.0.0.1');
`, { flag: 'wx' });
console.log(`Created ${product} fixture in ${dir}`);
