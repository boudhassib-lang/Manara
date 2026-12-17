# Install manually from GitHub (Android phone or desktop)

1. Download and extract `Manara-4.0-Editorial-Nightfall.zip`.
2. Open your repository: https://github.com/boudhassib-lang/Manara
3. Choose **Add file → Upload files**.
4. Upload `manara-4.css` to the repository root (same level as `styles.css`).
5. Commit the new file to `main` with message: `Add Manara 4.0 editorial nightfall theme`.
6. Open `index.html` in GitHub and tap the pencil (Edit).
7. Find this line:
   `<link rel="stylesheet" href="styles.css">`
8. Immediately BELOW it, add:
   `<link rel="stylesheet" href="manara-4.css">`
9. Commit the edit with message: `Enable Manara 4.0 visual layer`.

## Build and install the Android app
The existing GitHub Actions workflow should run after the commit. Open:
https://github.com/boudhassib-lang/Manara/actions

Wait for **Build Android APK** to finish successfully, then open that run, download its APK artifact, extract it, and install the APK.

## Rollback
If you dislike the result, remove the added stylesheet link from `index.html` and commit. The original `styles.css` remains untouched.

## Notes
- Do not replace `styles.css`.
- Do not upload this ZIP itself into the app source.
- The stylesheet only changes presentation; all current app functions remain owned by the existing JavaScript.
