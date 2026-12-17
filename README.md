# Manara (منارة): words that light the way

An open, artistic book of quotations. One codebase ships as an installable web app, Windows/Mac/Linux desktop app, and Android/iOS apps. Built from `PROMPT.md`.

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
- iOS app: `npm run cap:add:ios`, `npm run cap:sync`, `npm run cap:open:ios` (Mac with Xcode).
- No-code: paste your hosted link into pwabuilder.com for Android, Windows and iOS packages.

## Online library
Search also queries Wikiquote (CC BY-SA 4.0) when the device is online. It works in the installed app, desktop app and APK, not inside a sandboxed preview.

## Sources and the AI guide
Search reaches Wikiquote (quotations), Project Gutenberg and Open Library (books and novels), PoetryDB (poems), bible-api.com (KJV) and AlQuran Cloud (Yusuf Ali). All need an internet connection and work in the installed app, desktop app and APK.
The Guide works offline by matching your mood to quotations. For written answers from Claude, open Guide > Connect Claude and paste your own Anthropic API key (stored only on the device, billed to your account). For a public release, put the API call behind your own small server instead of using a personal key.

## Portraits of thinkers
`npm run portraits` fetches public-domain portraits (licence-checked, credited) then `npm run build`. Or tap **Add portrait** in the app.

## Edit content
Quotes, prompts and resources: `js/data.js`. Author medallions and portrait names: `js/authors.js`. Palettes: top of `js/app.js`. Bump the cache name in `sw.js` after changes.
