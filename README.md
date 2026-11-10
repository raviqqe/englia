# dictionary

An English dictionary for English learners.

- [Store listing](store-listing.md)
- [Advertisement](advertisement.md)

## Infrastructure

- [Wiktionary](https://en.wiktionary.org)
- [Firebase](https://console.firebase.google.com/project/dictionary-d4b4f)
- [Vercel](https://vercel.com/raviqqe/dictionary)
- [Sentry](https://raviqqe.sentry.io/projects/dictionary/?project=4504559868116992)
- [PWABuilder][pwa-builder]

### Assets

- [unDraw](https://undraw.co/)

## Profiling

### Performance

- [About page](https://pagespeed.web.dev/report?url=https%3A%2F%2Fenglia.app%2Fabout)
- [Application top page](https://pagespeed.web.dev/report?url=https%3A%2F%2Fenglia.app%2F)
- Searching "apple"
  - [Englia](https://pagespeed.web.dev/report?url=https%3A%2F%2Fenglia.app%2Fdefinition%2Fapple)
  - [Wiktionary](https://pagespeed.web.dev/report?url=https%3A%2F%2Fen.wiktionary.org%2Fwiki%2Fapple)
  - [Dictionary.com](https://pagespeed.web.dev/report?url=https%3A%2F%2Fwww.dictionary.com%2Fbrowse%2Fapple)
  - [Vocabulary.com](https://pagespeed.web.dev/report?url=https%3A%2F%2Fwww.vocabulary.com%2Fdictionary%2Fapple)
  - [Cambridge Dictionary](https://pagespeed.web.dev/report?url=https%3A%2F%2Fdictionary.cambridge.org%2Fdictionary%2Fenglish%2Fapple)

### SEO

- [Seobility](https://www.seobility.net/)

## Channels

- [Google Search](https://search.google.com/search-console?resource_id=https://englia.app/)
- [AlternativesTo](https://alternativeto.net/software/infinidict/about/)
- [Product Hunt](https://www.producthunt.com/posts/infinidict)

## Release workflow

1. Go to [PWABuilder][pwa-builder].
1. Set a URL.
1. Download a package for a specific platform.

### Windows

1. Set a package ID.
1. Set a publisher display name.
1. Set a publisher ID.
   - These information is available in a "Package Identity" page found at "Home -> Apps and games -> InfiniDict" in Microsoft Partner Center.
1. Uncheck a "Holographic" device.
1. Click a "Download Package" button.

### Android

The `android` workflow on GitHub Actions builds the app from `android/twa-manifest.json` with [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) instead of PWABuilder and publishes it to Google Play.

1. Set a version and increment a version code in `android/twa-manifest.json`.
1. Merge the change into the `main` branch.
   - The workflow publishes the app to the internal testing track.
   - Run the workflow manually to publish it to another track.
1. Promote the release in Google Play Console.

The workflow requires the following secrets in the `google-play` environment.

- `ANDROID_KEYSTORE`: A keystore of the upload key encoded in Base64
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_PASSWORD`
- `GOOGLE_PLAY_SERVICE_ACCOUNT`: A JSON key of a service account permitted to release the app

### iOS

#### PWA Builder

Follow instructions in [the PWABuilder documentation](https://docs.pwabuilder.com/#/builder/app-store).

1. Set a bundle ID to `org.code2d.dictionary`.
1. Set "Image URL" to a maskable icon.
1. Set "Permitted URLs" to the ones listed below.
   - `accounts.google.com`
   - `accounts.youtube.com`
   - `appleid.apple.com`
   - `login.live.com`
   - `login.microsoftonline.com`
1. Click a "Download Package" button.

#### XCode

1. Unzip a downloaded `Englia.zip` file.
1. Run `pod install` in a `src` directory.
1. Open a `Englia.xcworkspace` directory.
1. Configure the following options in `Englia.xcodeproj` -> TARGETS -> Englia.
   - General
     - Identity
       - Category: `Education`
       - Display name: `Englia`
       - Version
       - Build (optional)
     - Deployment Info
       - Status bar style: `Default`
     - App Icons and Launch Screen
       - App Icons Source
         - Enable "Include all app icon assets."
   - Signing & Capabilities
     - Signing
       - Team
     - App Sandbox
       - Remove unnecessary capabilities.

## Technical notes

Currently, a `redirect` function in Next.js 13 is very slow. Use it with server-side redirects in `next.config.js` always, or duplicate pages.

## Manual testing

Migrate those to automatic unit tests.

### Re-subscription in app

1. Sign in.
1. Subscribe a pro plan.
1. Cancel subscription.
1. See a pro plan cancelled.
1. Re-subscribe a pro plan.
1. See a pro plan re-subscribed.

### Re-subscription by Google Play

1. Sign in.
1. Subscribe a pro plan.
1. Cancel subscription.
1. See a pro plan cancelled.
1. Re-subscribe a pro plan on Google Play.
1. See a pro plan re-subscribed.

### Subscription reuse prevention

1. Sign in.
1. Subscribe a pro plan.
1. Sign out.
1. See subscription disabled.
1. Sign in with another account.
1. See a pro plan cancelled.
1. See subscription disabled.

### Account migration

1. Sign in.
1. Subscribe a pro plan.
1. Cancel subscription.
1. Sign out.
1. Sign in with another account.
1. Subscribe a pro plan.
1. See a pro plan subscribed.

[pwa-builder]: https://www.pwabuilder.com/
