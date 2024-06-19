import { rmdir, mkdir } from "node:fs/promises";
import { ScreenshotCapturer } from "@dictionary/application/infrastructure/node";
import screenshotConfiguration from "@/../screenshots.json";
import configuration from "@dictionary/application/configuration";

for (const [platform, options] of Object.entries(
  screenshotConfiguration.landing.sizes,
)) {
  const directory = `asset/screenshots/landing/${platform}`;

  const capturer = new ScreenshotCapturer(configuration.domain, directory);

  await mkdir(directory, { recursive: true });
  await rmdir(directory, { recursive: true });

  for (const path of screenshotConfiguration.landing.urls) {
    await capturer.capture(path, options);
  }
}
