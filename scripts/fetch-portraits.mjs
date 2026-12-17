// Downloads portraits of the authors in js/authors.js from Wikipedia/Wikimedia Commons.
// Only files whose licence is Public Domain or CC0 are kept. Credits go to images/portraits/CREDITS.json.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
const AU = new Function(readFileSync('js/authors.js', 'utf8') + ';return AU')();
const H = { headers: { 'User-Agent': 'VoicesApp/1.1 (personal quotation app; portrait fetch script)' } };
const dir = 'images/portraits', cf = `${dir}/CREDITS.json`;
mkdirSync(dir, { recursive: true });
const credits = existsSync(cf) ? JSON.parse(readFileSync(cf, 'utf8')) : {};
const wait = ms => new Promise(r => setTimeout(r, ms));
for (const a of AU) {
  const out = `${dir}/${a.slug}.jpg`;
  if (existsSync(out)) { console.log('have   ', a.name); continue; }
  try {
    const s = await (await fetch('https://en.wikipedia.org/api/rest_v1/page/summary/' + a.wiki, H)).json();
    const src = s.originalimage && s.originalimage.source;
    if (!src) { console.log('no image', a.name); continue; }
    const file = decodeURIComponent(src.split('/').pop());
    const q = await (await fetch('https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo&iiprop=extmetadata%7Curl&iiurlwidth=1400&titles=' + encodeURIComponent('File:' + file), H)).json();
    const ii = (Object.values(q.query.pages)[0].imageinfo || [])[0];
    const m = (ii && ii.extmetadata) || {};
    const lic = (m.LicenseShortName && m.LicenseShortName.value) || 'unknown';
    if (!ii || !/^(public domain|pd|cc0)/i.test(lic)) { console.log('skipped (' + lic + ')', a.name); continue; }
    const img = await fetch(ii.thumburl || ii.url, H);
    writeFileSync(out, Buffer.from(await img.arrayBuffer()));
    credits[a.slug] = { name: a.name, file, license: lic, artist: ((m.Artist && m.Artist.value) || '').replace(/<[^>]+>/g, ''), page: ii.descriptionurl };
    console.log('saved  ', a.name);
  } catch (e) { console.log('failed ', a.name, e.message); }
  await wait(500);
}
writeFileSync(cf, JSON.stringify(credits, null, 2));
console.log('Done. Run "npm run build" to include the portraits.');
