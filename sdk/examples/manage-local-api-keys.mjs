// Run with Node 24+ from a source checkout or an unpacked SDK starter.
import assert from 'node:assert/strict';
import {submitApiKeyForm} from '../starter/api-keys/management.ts';

// Deterministic fixture. In a product the callbacks use its persistent key service.
// Call this after the product's authentication, authorization, origin and CSRF checks.
const events=[];
const actions={
  issue: async label=>{events.push(label);return 'example-only';},
  revoke: async id=>{events.push(id);},
};
const result=await submitApiKeyForm({action:'issue',label:'Отчёт',expiresAt:'2099-01-01T10:00'},actions);
assert.deepEqual(result,{kind:'issued',token:'example-only'});
assert.deepEqual(events,['Отчёт']);
