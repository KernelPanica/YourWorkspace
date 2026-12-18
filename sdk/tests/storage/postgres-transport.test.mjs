import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { PostgresTransport, postgresQueryTimeout } from '../../starter/postgres/transport.ts';

test('query timeout defaults, overrides and validation', () => {
  assert.equal(postgresQueryTimeout(''), 30000);
  assert.equal(postgresQueryTimeout('42'), 42);
  for (const value of ['0', '120001', '-1', '1.5', 'abc', '9007199254740992']) {
    assert.throws(() => postgresQueryTimeout(value), /1\.\.120000/);
  }
});

test('lost commit is not replayed, pinned rollback fails, and new operations reconnect', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pg-transport-'));
  const log = join(dir, 'queries');
  const module = join(dir, 'pg.mjs');
  writeFileSync(module, `import {appendFileSync} from 'node:fs';
export default {types:{setTypeParser(){}},Client:class {
 constructor({connectionTimeoutMillis}){this.connectMs=connectionTimeoutMillis;}
 on(){} async connect(){} async end(){}
 async query({text,query_timeout}) {
  appendFileSync(${JSON.stringify(log)},text+'\\n');
  if(text==='COMMIT') throw Object.assign(new Error('connection terminated after COMMIT'),{code:'08006'});
  if(text==='BAD SQL') throw Object.assign(new Error('syntax error'),{code:'42601'});
  if(text==='LOCK') throw Object.assign(new Error('canceling statement due to lock timeout'),{code:'55P03'});
  return {rows:[[query_timeout,this.connectMs]],fields:[{name:'timeout'},{name:'connectMs'}],rowCount:1};
 }
}};`);
  const transport = new PostgresTransport({url:'fixture',module:pathToFileURL(module).href,numericOids:[]});
  const query = (sql, timeout, pin, pinned = false) => transport.query(sql, [], timeout, pin, pinned);
  try {
    const begin = query('BEGIN');
    assert.deepEqual(begin.rows, [[30000,30000]]);
    assert.deepEqual(query('SELECT', 123, begin.connection, true).rows, [[123,30000]]);
    for (const timeout of [0, 120001, 1.5, NaN]) assert.throws(() => query('INVALID', timeout), /Invalid PostgreSQL query timeout/);
    assert.throws(() => query('BAD SQL', undefined, begin.connection, true), e => e.code === '42601' && /syntax error/.test(e.message));
    assert.throws(() => query('LOCK', undefined, begin.connection, true), e => e.code === '55P03');
    assert.equal(query('ROLLBACK', undefined, begin.connection, true).connection, begin.connection);
    const unrelated = query('BEGIN');
    assert.throws(() => query('COMMIT', undefined, begin.connection, true), e => e.code === '08007');
    assert.throws(() => query('ROLLBACK', undefined, begin.connection, true), e => e.code === '08007');
    const recovered = query('SELECT AFTER', 7500);
    assert.deepEqual(recovered.rows, [[7500,7500]]);
    assert.notEqual(recovered.connection, unrelated.connection);
    assert.deepEqual(readFileSync(log, 'utf8').trim().split('\n'), ['BEGIN', 'SELECT', 'BAD SQL', 'LOCK', 'ROLLBACK', 'BEGIN', 'COMMIT', 'SELECT AFTER']);
  } finally {
    await transport.close();
    rmSync(dir, {recursive:true, force:true});
  }
});
