import { rmdir, mkdir } from "node:fs/promises";
import screenshotConfiguration from "@/../screenshots.json";
import configuration from "@/configuration.json";
import { ScreenshotCapturer } from "@/infrastructure/screenshot-capturer";

const directory = "asset/screenshots/landing";

const capturer = new ScreenshotCapturer(configuration.domain, directory);

await mkdir(directory, { recursive: true });
await rmdir(directory, { recursive: true });

for (const path of screenshotConfiguration.landing.urls) {
  for (const options of screenshotConfiguration.landing.sizes) {
    await capturer.capture(path, options);
  }
}
