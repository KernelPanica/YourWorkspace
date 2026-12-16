import assert from 'node:assert/strict';
import {lstat,mkdtemp,readdir,rename,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {test} from 'node:test';
import {withBackupStage} from '../../starter/ops/backup-stage.ts';
import {leaseExpiresAt,retryAvailableAt} from '../../starter/ops/queue-timing.ts';
import {checkedMigrationVersion,checksumMigrations} from '../../starter/postgres/migration-ledger.ts';

test('backup staging is private and is removed after failure or publication', async () => {
  const root=await mkdtemp(join(tmpdir(),'sdk-backup-test-'));
  try {
    await assert.rejects(withBackupStage(join(root,'stage-'),async staging=>{
      assert.equal((await lstat(staging)).mode & 0o777,0o700);
      await writeFile(join(staging,'database'),'partial');
      throw new Error('test interruption');
    }),/test interruption/);
    assert.deepEqual(await readdir(root),[]);
    await withBackupStage(join(root,'stage-'),async staging=>{
      await writeFile(join(staging,'database'),'complete');
      await rename(staging,join(root,'backup'));
    });
    assert.deepEqual(await readdir(root),['backup']);
  } finally {
    await rm(root,{recursive:true,force:true});
  }
});

test('leases and retry timestamps reject invalid durations and integer overflow', () => {
  assert.equal(leaseExpiresAt(5,3000),3005);
  assert.equal(retryAvailableAt(5,0),5);
  assert.throws(()=>leaseExpiresAt(5,0),/Invalid job lease/);
  assert.throws(()=>retryAvailableAt(5,-1),/Invalid job failure metadata/);
  assert.throws(()=>leaseExpiresAt(Number.MAX_SAFE_INTEGER,1),/Invalid job time/);
});

test('legacy versions can enroll once and an enrolled ledger must match its marker', () => {
  const migrations=checksumMigrations(['SELECT 1','SELECT 2']);
  assert.equal(checkedMigrationVersion(migrations,1),1);
  assert.equal(checkedMigrationVersion(migrations,1,migrations.slice(0,1)),1);
  assert.throws(()=>checkedMigrationVersion(migrations,1,[]),/ledger disagrees/);
  assert.throws(()=>checkedMigrationVersion(migrations,1,[{version:1,checksum:'changed'}]),/checksum mismatch/);
  assert.throws(()=>checkedMigrationVersion(migrations,3),/unsupported schema version/);
});
