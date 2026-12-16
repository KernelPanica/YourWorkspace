import {test} from 'node:test';
import assert from 'node:assert/strict';
import {IdentityChecks, IdentityStatusUnavailable, externalSubjectStatus, identityCheckIsFresh, oidcStatusUrl, yourSpaceSubjectStatus} from '../../starter/auth/identity-freshness.ts';

test('expires at the 30-second boundary and ignores future observations', () => {
  assert.equal(identityCheckIsFresh(1000, 1000), true);
  assert.equal(identityCheckIsFresh(1000, 30999), true);
  assert.equal(identityCheckIsFresh(1000, 31000), false);
  assert.equal(identityCheckIsFresh(1000, 999), false);
});

test('a newer observed denial takes precedence over an in-flight allow', async () => {
  const checks = new IdentityChecks();
  let approve;
  const inFlight = checks.check('subject', () => new Promise(resolve => { approve = resolve; }));
  checks.remember('subject', false);
  approve(true);
  assert.equal(await inFlight, false);
  assert.equal(await checks.check('subject', async () => true), false);
});

test('YourSpace confirms current role independently of browser sessions', async () => {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({url, init});
    return Response.json({id:'person', active:true, erased:false, membershipStatus:'active', role:'member'});
  };
  const status = await yourSpaceSubjectStatus(fetch, 'https://directory.example', 'client', 'secret', 'person');
  assert.deepEqual(status, {active:true, role:'member'});
  assert.equal(calls[0].url, 'https://directory.example/api/directory/people/person');
  assert.equal(calls[0].init.headers.authorization, 'Basic ' + btoa('client:secret'));
  assert.equal(calls[0].init.redirect, 'error');
});

test('rejects uncertain or mismatched identities in the external adapter response', async () => {
  for (const unsafe of ['http://status.example/check', 'https://user@status.example/check', 'https://status.example/check?token=secret']) {
    assert.throws(() => oidcStatusUrl(unsafe));
  }
  const url = oidcStatusUrl('https://status.example/check');
  for (const reply of [{sub:'other',active:true,admin:true},{sub:'person',active:true},{sub:'person',active:1,admin:true}]) {
    await assert.rejects(externalSubjectStatus(async () => Response.json(reply), url, 'client', 'secret', 'person'), IdentityStatusUnavailable);
  }
  const denied = await externalSubjectStatus(async () => Response.json({sub:'person',active:true,admin:false}), url, 'client', 'secret', 'person');
  assert.deepEqual(denied, {active:true,admin:false});
});

test('early refresh sees demotion, while an outage cannot extend the previous allowance', async t => {
  const checks = new IdentityChecks(5000);
  let now = 100_000;
  t.mock.method(Date, 'now', () => now);
  assert.equal(await checks.check('subject', async () => true), true);
  now += 5000;
  assert.equal(await checks.check('subject', async () => false), false);
  assert.equal(await checks.check('other', async () => true), true);
  now += 29_999;
  const offline = async () => { throw new IdentityStatusUnavailable(); };
  assert.equal(await checks.check('other', offline), true);
  now++;
  await assert.rejects(checks.check('other', offline), IdentityStatusUnavailable);
});
