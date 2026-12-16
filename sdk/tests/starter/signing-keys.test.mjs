import assert from 'node:assert/strict';
import test from 'node:test';
import {withSigningKeyRefresh} from '../../starter/auth/signing-keys.ts';

for (const [label, kid, before, after, expected, reads] of [
  ['known', 'v2', ['v2'], [], 'v2', [false]],
  ['rotated', 'v2', ['v1'], ['v1','v2'], 'v2', [false,true]],
  ['still unknown', 'v2', ['v1'], ['v1'], undefined, [false,true]],
  ['ambiguous', 'v2', ['v2','v2'], ['v2'], undefined, [false]],
  ['ambiguous after refresh', 'v2', [], ['v2','v2'], undefined, [false,true]],
  ['no ID for refresh', undefined, [], [], undefined, [false]],
]) {
  test(label, async () => {
    const calls = [];
    const got = await withSigningKeyRefresh(kid, async fresh => {
      calls.push(fresh);
      return fresh ? after : before;
    }, key => key === kid);
    assert.deepEqual(calls, reads);
    assert.equal(got, expected);
  });
}
