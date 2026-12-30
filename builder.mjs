import { cp, mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import config from './home.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const source = resolve(root, 'home');
const target = resolve(root, 'dist/home');
const theme = config.theme;

// Baca katalog preset tanpa menjalankan event browser.
const window = {};
runInNewContext(await readFile(resolve(source, 'assets/js/theme-engine.js'), 'utf8'), {
    window,
    document: { addEventListener() {} }
});
const presets = window.DIGTA_M3.PRESETS;
if (!Object.hasOwn(presets, theme.defaultColor)) throw new Error('defaultColor tidak terdaftar');
if (!['light', 'dark'].includes(theme.defaultMode)) throw new Error('defaultMode tidak valid');
if (typeof theme.colorSwitcher !== 'boolean' || typeof theme.modeSwitcher !== 'boolean') throw new Error('Switcher harus boolean');

await mkdir(target, { recursive: true });
await cp(source, target, { recursive: true });
const seed = presets[theme.defaultColor];

// Sisipkan token default sebelum browser merender halaman.
const cssPath = resolve(target, 'assets/css/tokens.css');
let css = await readFile(cssPath, 'utf8');
for (const mode of ['light', 'dark']) {
    const selector = mode === 'light' ? ':root' : '[data-theme="dark"]';
    css += '\n' + selector + ' {\n' + Object.entries(seed[mode]).map(([key, value]) => '    --md-sys-color-' + key + ': ' + value + ';').join('\n') + '\n}\n';
}
await writeFile(cssPath, css);

// Konfigurasi runtime berlaku sama pada semua halaman.
const enginePath = resolve(target, 'assets/js/theme-engine.js');
let engine = await readFile(enginePath, 'utf8');
engine = engine.replace('const savedPreset = localStorage.getItem("digta-m3-seed") || "ungu-digta";', 'const savedPreset = ' + (theme.colorSwitcher ? 'localStorage.getItem("digta-m3-seed") || ' : '') + JSON.stringify(theme.defaultColor) + ';');
engine = engine.replaceAll('PRESETS["ungu-digta"]', 'PRESETS[' + JSON.stringify(theme.defaultColor) + ']');
await writeFile(enginePath, engine);
const appPath = resolve(target, 'assets/js/app.js');
let app = await readFile(appPath, 'utf8');
app = app.replace('const savedPreset = localStorage.getItem("digta-m3-seed") || "ungu-digta";', 'const savedPreset = ' + (theme.colorSwitcher ? 'localStorage.getItem("digta-m3-seed") || ' : '') + JSON.stringify(theme.defaultColor) + ';');
app = app.replaceAll('PRESETS["ungu-digta"]', 'PRESETS[' + JSON.stringify(theme.defaultColor) + ']');
if (!theme.modeSwitcher) app = app.replace('const savedTheme = localStorage.getItem("digta-theme");', 'const savedTheme = null;');
await writeFile(appPath, app);

for (const name of await readdir(target)) {
    if (!name.endsWith('.html')) continue;
    const path = resolve(target, name);
    let html = await readFile(path, 'utf8');
    html = html.replace(/data-theme="light"/, 'data-theme="' + theme.defaultMode + '"');
    if (!theme.colorSwitcher) html = html.replace(/<div class="seed-switcher"[^>]*>[\s\S]*?<\/div>/g, '');
    if (!theme.modeSwitcher) html = html.replace(/<button\b[^>]*id="themeToggle"[^>]*>[\s\S]*?<\/button>/g, '');
    if (theme.modeSwitcher) html = html.replace('</head>', '<script>try{var m=localStorage.getItem("digta-theme");if(m==="light"||m==="dark")document.documentElement.setAttribute("data-theme",m)}catch(e){}</script>\n</head>');
    await writeFile(path, html);
}
console.log('Home built: ' + theme.defaultColor + ' / ' + theme.defaultMode);
