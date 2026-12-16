import assert from 'node:assert/strict';
import test from 'node:test';
import {safeLoginReturn} from '../../starter/auth/return-path.ts';

const isScreen = path => path === '/people' || path === '/people/Ким';

test('preserves the spelling of a screen, filter and fragment', () => {
  for (const address of ['/people?q=a%20b#contact', '/people/%D0%9A%D0%B8%D0%BC?folder=a%2Fb#top']) {
    assert.equal(safeLoginReturn(address, isScreen), address);
  }
});
test('falls back for malformed, non-local, API and unavailable destinations', () => {
  for (const address of [null, [], '/%GG', '/%FF', '/people/../people', 'https://example.test/people',
    '//example.test', '/%2fother', '/people%5Cother', '/api', '/api/v1', '/%61pi/v1', '/login', '/unknown']) {
    assert.equal(safeLoginReturn(address, isScreen), '/');
  }
  assert.equal(safeLoginReturn('/%61pi/v1'), '/');
});
test('the local key management screen survives sign-in while API resources stay excluded',()=>{
  for(const path of ['/API','/api','/API/','/api/'])assert.equal(safeLoginReturn(path),path);
  for(const path of ['/aPi','/%61pi','/API/internal'])assert.equal(safeLoginReturn(path),'/');
});
