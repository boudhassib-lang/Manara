import { rmSync, mkdirSync, cpSync, existsSync, writeFileSync, readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
for (const f of ['index.html','styles.css','manara-4.css','manifest.webmanifest','sw.js','js','icons','images','assets','styles']) if (existsSync(f)) cpSync(f, `www/${f}`, { recursive: true });
// Bundle fonts so the app is fully offline (skips any font file that is not installed).
const RANGE = {
  latin: 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+2074,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD',
  arabic: 'U+0600-06FF,U+200C-200E,U+2010-2011,U+204F,U+2E41,U+FB50-FDFF,U+FE80-FEFC'
};
const fonts = [
  ['cormorant-garamond','Cormorant Garamond',[300,500,600],['normal','italic'],['latin']],
  ['jost','Jost',[400,500],['normal'],['latin']],
  ['amiri','Amiri',[400,700],['normal'],['latin','arabic']]
];
let css = '', n = 0;
for (const [pkg, fam, weights, styles, subsets] of fonts) for (const sub of subsets) for (const w of weights) for (const s of styles) {
  const file = `${pkg}-${sub}-${w}-${s}.woff2`, src = `node_modules/@fontsource/${pkg}/files/${file}`;
  if (!existsSync(src)) continue;
  cpSync(src, `www/fonts/${file}`); n++;
  css += `@font-face{font-family:'${fam}';font-style:${s};font-weight:${w};font-display:swap;src:url(${file}) format('woff2');unicode-range:${RANGE[sub]}}\n`;
}
writeFileSync('www/fonts/fonts.css', css);
const portraitDir = 'images/portraits';
const portraits = existsSync(portraitDir)
  ? readdirSync(portraitDir, { withFileTypes: true }).filter(entry => entry.isFile() && /\.jpe?g$/i.test(entry.name)).map(entry => entry.name)
  : [];
writeFileSync('www/portrait-manifest.json', JSON.stringify(portraits));
const files = [];
function collect(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) collect(path);
    else files.push(path.slice(4));
  }
}
collect('www');
files.sort();
files.push('precache-manifest.json');
writeFileSync('www/precache-manifest.json', JSON.stringify(files));
const hash = createHash('sha256');
for (const file of files) hash.update(file).update(readFileSync(`www/${file}`));
const cacheVersion = hash.digest('hex').slice(0, 12);
const swPath = 'www/sw.js';
const sw = readFileSync(swPath, 'utf8');
if (!sw.includes('__CACHE_VERSION__')) throw new Error('The service worker cache version marker is missing.');
writeFileSync(swPath, sw.replace('__CACHE_VERSION__', cacheVersion));
console.log(`Built www/ with ${n} bundled font files and ${files.length - 1} offline assets (cache ${cacheVersion}). Deploy this folder to any HTTPS static host.`);
