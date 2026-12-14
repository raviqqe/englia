# Release

## Web

In the Cloudflare dashboard, open **Settings > Builds** for the `dictionary` Worker and configure the following commands from the repository root.

| Setting                              | Command                                                     |
| ------------------------------------ | ----------------------------------------------------------- |
| Build command                        | `node --run build`                                          |
| Deploy command                       | `pnpm --dir web exec cf deploy --prebuilt`                  |
| Non-production branch deploy command | `pnpm --dir web exec cf workers versions create --prebuilt` |

Both commands use the build in `web/.cloudflare/output`. Branches other than `main` upload a version without changing live traffic.

Set `API_ACCESS_TOKEN` and `REVENUECAT_API_KEY` as build variables. Store `OPENAI_API_KEY` as a Worker secret.

## Store packages

1. Go to [PWABuilder](https://www.pwabuilder.com/).
1. Set a URL.
1. Download a package for a specific platform.

## Windows

1. Set a package ID.
1. Set a publisher display name.
1. Set a publisher ID.
   - These information is available in a "Package Identity" page found at "Home -> Apps and games -> InfiniDict" in Microsoft Partner Center.
1. Uncheck a "Holographic" device.
1. Click a "Download Package" button.

## Android

The `android` workflow on GitHub Actions builds the app from `android/twa-manifest.json` with [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) instead of PWABuilder and publishes it to Google Play.

1. Set a version and increment a version code in `android/twa-manifest.json`.
1. Merge the change into the `main` branch.
   - The workflow publishes the app to the internal testing track.
1. Promote the release in Google Play Console.

The workflow requires the following secrets in the `google-play` environment.

- `ANDROID_KEYSTORE`: A keystore of the upload key encoded in Base64
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_PASSWORD`
- `GOOGLE_PLAY_SERVICE_ACCOUNT`: A JSON key of a service account permitted to release the app

## iOS

### PWA Builder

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

### XCode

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
