# Build prompt: "Manara" (منارة), an open, artistic book of quotations

**Role:** senior product designer and front-end engineer shipping an award-calibre, installable app.

**Product:** Manara ("lighthouse" in Arabic) is a free, open inspiration source: quotations from scripture, history, literature, myth, philosophy and world proverbs, each with provenance. Brand idea: words are light, a beam that guides.

**Experience:**
1. Welcome page: animated lighthouse at dusk, sweeping beam, sea, glowing Arabic and Latin wordmark, rotating quotation, Enter and Search actions.
2. Today: quote of the day, large editorial typography, author medallion, reflection prompt, optional portrait, save, copy, share as image card, find the source.
3. Explore: six section rooms as generative-gradient cards, a library of reading resources, an About note.
4. Search: free text plus theme chips (Light, Hope, Courage, Wisdom, Love, Time, Justice, Peace, Beauty), results open in the reader.
5. Saved: favourites persisted on the device.

**Visual system:** animated mesh-gradient backgrounds per section in night and day palettes; Cormorant Garamond for display, Jost for interface, Amiri for Arabic; film grain, glass navigation, gold-foil wordmark, word-by-word reveal, floating particles, pointer parallax. Respect reduced motion. WCAG AA contrast.

**Content rules:** public-domain, scriptural or traditional texts and very short, correctly attributed lines. Mark loose translations "(paraphrased)". Never present misattributed quotes.

**Engineering:** dependency-free vanilla JS, responsive from 320px, PWA (manifest, maskable icons, service worker, install prompt), offline fonts, Electron desktop installers, Capacitor mobile apps, licence-checked portrait fetch script.

## Revision 4 requirements
- Open sources: Wikiquote, Project Gutenberg, Open Library, PoetryDB, bible-api.com, AlQuran Cloud, always credited, only when online.
- Guide: offline mood-based recommender plus optional Claude answers (user-supplied key), never inventing quotations.
- Creative touches: cross-cultural "In conversation" voice per quote, personal reflection notes, ambient sea sound, "Read the books" link.
