import { rmdir, mkdir } from "node:fs/promises";
import screenshotConfiguration from "@/../screenshots.json.js";
import configuration from "@/configuration.json.js";
import { ScreenshotCapturer } from "@/infrastructure/screenshot-capturer.js";

for (const [platform, options] of Object.entries(
  screenshotConfiguration.landing.sizes
)) {
  const directory = `asset/screenshots/landing/${platform}`;

  const capturer = new ScreenshotCapturer(configuration.domain, directory);

  await mkdir(directory, { recursive: true });
  await rmdir(directory, { recursive: true });

  for (const path of screenshotConfiguration.landing.urls) {
    await capturer.capture(path, options);
  }
}
