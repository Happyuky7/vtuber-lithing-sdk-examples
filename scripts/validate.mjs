// Checks every example folder with the SDK's validator (the installer's rules). Build first.
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { listExamples } from './examples.mjs';

const validator = join(dirname(createRequire(import.meta.url).resolve('vtuber-lithing-sdk/manifest.schema.json')), 'bin', 'vtuber-lithing-sdk.mjs');
let failed = false;
for (const example of listExamples()) {
  try { execFileSync(process.execPath, [validator, 'validate', example.dir], { stdio: 'inherit' }); }
  catch { failed = true; }
}
if (failed) process.exit(1);
