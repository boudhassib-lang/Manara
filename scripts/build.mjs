import { rmSync, mkdirSync, cpSync, existsSync, writeFileSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www/fonts', { recursive: true });
for (const f of ['index.html','styles.css','manara-4.css','manifest.webmanifest','sw.js','js','icons','images']) if (existsSync(f)) cpSync(f, `www/${f}`, { recursive: true });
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
console.log(`Built www/ with ${n} bundled font files. Deploy this folder to any HTTPS static host.`);
