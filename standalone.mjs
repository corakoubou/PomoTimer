import {readFileSync, writeFileSync} from 'node:fs';
const read = path => readFileSync(new URL('作業用タイマー/wwwroot/' + path, import.meta.url), 'utf8');
const schedule = read('js/schedule.js');
const app = read('js/app.js')
    .replace(/^import .*$/gm, '')
    .replace(/let currentUser = null;[\s\S]*?boot\(\);/, '')
    .replace(/^( +)if \(currentUser\) \{[\s\S]*?^\1\}/gm, '')
    .replace(/function buildMTimerRowFromLog[\s\S]*?function diffSeconds/, 'function diffSeconds');
const html = read('index.html')
    .replace(/<!-- Login Panel -->[\s\S]*?(?=<div class="main">)/, '')
    .replace('<link rel="stylesheet" href="./css/style.css">', () => '<style>\n' + read('css/style.css') + '\n</style>')
    .replace('<script type="module" src="./js/app.js"></script>', () => '<script type="module">\n' + schedule + '\n' + app + '\n</script>');
if (/supabase|currentUser|authPanel|<script[^>]* src=|<link[^>]* href=|^import /im.test(html) || !html.includes(schedule))
    throw Error('単体版の外部依存と埋め込み処理を確認してください');
const output = new URL('PomoTimer.html', import.meta.url);
if (process.argv.includes('--check')) {
    if (readFileSync(output, 'utf8') !== html) throw Error('node standalone.mjs で単体版を更新してください');
} else writeFileSync(output, html);
