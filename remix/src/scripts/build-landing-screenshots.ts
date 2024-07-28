import { rmdir, mkdir } from "node:fs/promises";
import * as configuration from "@dictionary/application/configuration";
import { ScreenshotCapturer } from "@dictionary/application/infrastructure/node";
import screenshotConfiguration from "~/../screenshots.json";

for (const [platform, options] of Object.entries(
  screenshotConfiguration.landing.sizes,
)) {
  const directory = `asset/screenshots/landing/${platform}`;

  const capturer = new ScreenshotCapturer(configuration.domain.main, directory);

  await mkdir(directory, { recursive: true });
  await rmdir(directory, { recursive: true });

  for (const path of screenshotConfiguration.landing.urls) {
    await capturer.capture(path, options);
  }
}
