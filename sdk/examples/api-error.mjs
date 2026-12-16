import {decodeApiError} from '../starter/auth/api-error.ts';

const body = {
  code: 'validation_failed',
  requestId: 'example-request',
  errors: [{field: 'expiresAt', message: 'Choose a future date'}],
};

console.log(decodeApiError(400, body));
