import {execFileSync} from 'node:child_process';
import {test} from 'node:test';
import {fileURLToPath} from 'node:url';

test('単体HTMLが最新版と一致する', () => {
    execFileSync(process.execPath, [fileURLToPath(new URL('../standalone.mjs', import.meta.url)), '--check']);
});
