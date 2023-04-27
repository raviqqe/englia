import configuration from "@/configuration.json";
import screenshotConfiguration from "@/../screenshots.json";
import captureWebsite from "capture-website";
import { basename, join } from "node:path";
import { rmdir } from "node:fs/promises";

const baseUrl = "https://" + configuration.domain;
const directory = "asset/screenshots/landing";

await rmdir(directory, { recursive: true });

for (const path of screenshotConfiguration.landing.urls) {
  for (const { width, height, scale } of screenshotConfiguration.landing
    .sizes) {
    const url = new URL(path, baseUrl);
    const file = join(
      directory,
      `${width}x${height}`,
      basename(url.pathname) + ".png"
    );

    // eslint-disable-nnext-line no-console
    console.log({ url: url.toString(), file, width, height, scale });

    await captureWebsite.file(url.toString(), file, {
      delay: 4,
      height: height / scale,
      scaleFactor: scale,
      width: width / scale,
    });
  }
}
