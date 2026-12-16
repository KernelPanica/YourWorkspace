import {test} from 'node:test';
import assert from 'node:assert/strict';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {DatabaseSync} from 'node:sqlite';
import {SqlSessionOutages} from '../../starter/auth/session-outage.ts';

test('first outage deadline is shared between connections and survives reopening the session database', async t => {
  const root=await mkdtemp(join(tmpdir(),'sdk-session-outages-')),filename=join(root,'sessions.db');
  const firstDb=new DatabaseSync(filename),secondDb=new DatabaseSync(filename);
  t.after(async()=>{firstDb.close();secondDb.close();await rm(root,{recursive:true,force:true});});
  const first=new SqlSessionOutages(firstDb),second=new SqlSessionOutages(secondDb);
  let now=100_000;t.mock.method(Date,'now',()=>now);
  assert.equal(first.fail('one',now+120_000),130_000);
  now+=29_999;
  assert.equal(second.fail('one',now+120_000),130_000);
  const reopened=new DatabaseSync(filename);
  try { assert.equal(new SqlSessionOutages(reopened).deadline('one'),130_000); }
  finally { reopened.close(); }
  second.clear('one');assert.equal(first.deadline('one'),undefined);
  assert.equal(first.fail('one',now+120_000),159_999);
});
