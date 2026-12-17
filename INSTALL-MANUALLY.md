# Install Manara 4.0

The Editorial Nightfall theme is included in the app build; no manual stylesheet upload or HTML edit is needed.

## Android

1. Open the repository's [Actions page](https://github.com/boudhassib-lang/Manara/actions).
2. Select the latest successful **Build Android APK** run on `main`.
3. Download and extract the `manara-apk` artifact.
4. Open `app-debug.apk` on your Android device and approve installation if prompted.

## Web app

Run `npm install` and `npm run build`, then deploy the generated `www/` folder to an HTTPS static host. Open the hosted site and use your browser's **Install app** or **Add to Home Screen** option.
