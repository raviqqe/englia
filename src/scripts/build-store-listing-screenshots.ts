import { mkdir, rmdir } from "node:fs/promises";
import screenshotConfiguration from "@/../screenshots.json.js";
import configuration from "@/configuration.json.js";
import { ScreenshotCapturer } from "@/infrastructure/screenshot-capturer.js";

for (const [platform, { sizes }] of Object.entries(
  screenshotConfiguration.storeListing.platforms
)) {
  for (const options of sizes) {
    const directory = `asset/screenshots/${platform}/${options.width}x${options.height}`;

    const capturer = new ScreenshotCapturer(configuration.domain, directory);

    await mkdir(directory, { recursive: true });
    await rmdir(directory, { recursive: true });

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
