// node standalone.mjs で単体版を生成。--check は差分の検査のみ。
import {readFileSync, writeFileSync} from 'node:fs';
const read = name => readFileSync(new URL('作業用タイマー/wwwroot/' + name, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const holidays = read('js/japaneseHolidays.js');
const schedule = read('js/schedule.js').replace(/^import .* from "\.\/japaneseHolidays\.js";/m, '');
const bundle = [holidays, schedule].join('\n').replace(/^export /gm, '');
const app = read('js/app.js').replace('import("./schedule.js")',
    () => 'Promise.resolve().then(() => {\n' + bundle + '\nreturn { initSchedules };\n})');
const css = read('css/style.css');
const html = read('index.html')
    .replace(/<link rel="stylesheet" href="\.\/css\/style\.css[^"]*">/, () => '<style>\n' + css + '\n</style>')
    .replace(/<script src="\.\/js\/app\.js[^"]*" defer><\/script>/, () => '<script>\n' + app + '\n</script>');
if (!html.includes(bundle) || !html.includes(css) || /<script[^>]+src=|<link[^>]+href=|\bimport\s*[( {]|@import|\burl\(/i.test(html))
    throw Error('単体版の依存ファイルを確認してください');
const output = new URL('PomoTimer.html', import.meta.url);
if (process.argv.includes('--check')) {
    if (readFileSync(output, 'utf8').replace(/\r\n/g, '\n') !== html)
        throw Error('node standalone.mjs で単体版を更新してください');
} else writeFileSync(output, html);
