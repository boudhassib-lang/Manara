# Manara 4.0 (منارة): words that light the way

An open, artistic book of quotations with the Editorial Nightfall visual layer. One codebase ships as an installable web app, Windows/Mac/Linux desktop app, and Android/iOS apps. Built from `PROMPT.md`.

## Setup (once)
Install Node.js 18+, then in this folder: `npm install`

## Try it
`npm run dev` then open http://localhost:5173   |   `npm run desktop` for a desktop window.

## Installers you can send to people
- Windows: `npm run dist:win` (run on Windows)  |  macOS: `npm run dist:mac` (run on a Mac)  |  Linux: `npm run dist:linux`
Results appear in `dist/`.

## Phone apps
- Easiest: deploy `www/` (after `npm run build`) to Netlify Drop, Vercel or GitHub Pages, open the link, then Install (Android/Chrome) or Share > Add to Home Screen (iPhone).
- Android app: `npm run cap:add:android`, `npm run cap:sync`, `npm run cap:open:android`, then Build in Android Studio.
- The GitHub Actions workflow builds a debug APK on every push to `main`; download `manara-apk` from the successful run's artifacts.
- iOS app: `npm run cap:add:ios`, `npm run cap:sync`, `npm run cap:open:ios` (Mac with Xcode).
- No-code: paste your hosted link into pwabuilder.com for Android, Windows and iOS packages.

## Online library
Search also queries Wikiquote (CC BY-SA 4.0) when the device is online. It works in the installed app, desktop app and APK, not inside a sandboxed preview.

## Sources and the AI guide
Search reaches Wikiquote (quotations), Project Gutenberg and Open Library (books and novels), PoetryDB (poems), bible-api.com (KJV) and AlQuran Cloud (Yusuf Ali). All need an internet connection and work in the installed app, desktop app and APK.
The Guide works offline by matching your mood to quotations. For written answers from Claude, open Guide > Connect Claude and paste your own Anthropic API key (stored only on the device, billed to your account). For a public release, put the API call behind your own small server instead of using a personal key.

## Portraits of thinkers
`npm run portraits` fetches public-domain portraits (licence-checked, credited) then `npm run build`. Or tap **Add portrait** in the app.

## Reading and atmosphere
- Settings > Reading experience lets readers choose quotation size, line spacing and a serif or sans-serif face; preferences are stored on the device.
- Settings > Atmosphere Studio mixes Sea, Deep calm, Choir, Chant and Bowls independently. Each layer has its own volume and intensity controls, with Quiet, Open sea, Night reading and Reflection presets. Audio begins only after an explicit selection.
- The Sound button in the header still cycles through the original single-sound choices.

## Edit content
Quotes, prompts and resources: `js/data.js`. Author medallions and portrait names: `js/authors.js`. Palettes: top of `js/app.js`. The production build generates a precache manifest and content-derived service-worker cache version automatically.

## Languages, reminders, sounds
- Languages: English, Français, العربية (right-to-left). Interface and the 20 best-known quotations are translated; other quotations stay in their original/English wording. Online quotation search uses the Wikiquote of the chosen language.
- Daily reminder: Settings (gear icon). Reliable in the Android app (local notifications, scheduled 30 days ahead and refreshed whenever the app opens); in a browser it shows while Manara is open.
- Sounds are synthesised in the browser; no audio files are downloaded or bundled.
- Online sources: Wikiquote, Wikipedia (biographies, portraits with licence check), Wikimedia Commons, Project Gutenberg, Open Library, Internet Archive, PoetryDB, bible-api.com, AlQuran Cloud.
