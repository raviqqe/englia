import { mkdir, rmdir } from "node:fs/promises";
import screenshotConfiguration from "@/../screenshots.json";
import configuration from "@/configuration.json";
import { ScreenshotCapturer } from "@/infrastructure/screenshot-capturer";

for (const [platform, { sizes }] of Object.entries(
  screenshotConfiguration.storeListing.platforms
)) {
  const directory = `asset/screenshots/${platform}`;

  const capturer = new ScreenshotCapturer(configuration.domain, directory);

  await mkdir(directory, { recursive: true });
  await rmdir(directory, { recursive: true });

  for (const options of sizes) {
    for (const path of screenshotConfiguration.storeListing.urls) {
      await capturer.capture(
        path +
          "?" +
          new URLSearchParams({
            width: options.device.width.toString(),
          }).toString(),
        options
      );
    }
  }
}
