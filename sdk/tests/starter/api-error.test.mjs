import {test} from 'node:test';
import assert from 'node:assert/strict';
import {decodeApiError} from '../../starter/auth/api-error.ts';

test('the existing error formats decode to one client model', () => {
  const task = decodeApiError(400, {status: 400, code: 'validation_failed', requestId: 'task', errors: [{field: 'due',message: 'Use UTC'},{field: 'due',message: 'Use a future date'}]});
  assert.deepEqual(task.fieldErrors, {due: ['Use UTC', 'Use a future date']});
  assert.equal(task.kind, 'invalid');
  assert.equal(task.code, 'validation_failed');
  const wiki = decodeApiError(503, {code: 'SERVER_BUSY', requestId: 'wiki', messageKey: 'errors.server_busy', operationId: 'operation', fieldErrors: {document: ['Missing']}, retryable: false, recoveryActions: ['refresh_status']});
  assert.deepEqual(wiki, {status: 503, kind: 'unavailable', code: 'SERVER_BUSY', requestId: 'wiki', messageKey: 'errors.server_busy', operationId: 'operation', fieldErrors: {document: ['Missing']}, retryable: false, recoveryActions: ['refresh_status']});
  assert.equal(decodeApiError(401, {error: 'invalid_token'}).kind, 'authentication');
  assert.equal(decodeApiError(401, {error: 'invalid_token'}).code, 'invalid_token');
  assert.equal(decodeApiError(403, {code: 'ACCESS_DENIED'}).kind, 'forbidden');
});

test('malformed proxy responses cannot invent replay authority', () => {
  for (const body of [null, '<html>', [], {code: 1, status: 401, retryable: 'yes', recoveryActions: 'retry'}]) {
    assert.deepEqual(decodeApiError(502, body), {status: 502, kind: 'unavailable', code: null, requestId: null, messageKey: null, operationId: null, fieldErrors: {}, retryable: false, recoveryActions: []});
  }
  const error = decodeApiError(429, {retryable: true, recoveryActions: [42, 'refresh_status'], fieldErrors: JSON.parse('{"__proto__":["test"]}')});
  assert.equal(error.retryable, true);
  assert.deepEqual(error.recoveryActions, ['refresh_status']);
  assert.ok(Object.hasOwn(error.fieldErrors, '__proto__'));
  assert.equal(Object.getPrototypeOf(error.fieldErrors), Object.prototype);
});
