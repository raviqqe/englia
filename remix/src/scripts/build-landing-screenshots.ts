import { mkdir, rmdir } from "node:fs/promises";
import configuration from "@dictionary/application/configuration";
import { ScreenshotCapturer } from "@dictionary/application/infrastructure/node/extra";
import screenshotConfiguration from "~/../screenshots.json" with {
  type: "json",
};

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
