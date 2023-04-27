import configuration from "@/configuration.json";
import screenshotConfiguration from "@/../screenshots.json";
import { rmdir } from "node:fs/promises";
import { ScreenshotCapturer } from "@/infrastructure/screenshot-capturer";

const directory = "asset/screenshots/landing";

const capturer = new ScreenshotCapturer(
  "https://" + configuration.domain,
  "asset/screenshots/landing"
);

await rmdir(directory, { recursive: true });

for (const path of screenshotConfiguration.landing.urls) {
  for (const options of screenshotConfiguration.landing.sizes) {
    await capturer.capture(path, options);
  }
}
