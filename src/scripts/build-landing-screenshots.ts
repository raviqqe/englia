import configuration from "@/configuration.json";
import screenshotConfiguration from "@/../screenshots.json";
import captureWebsite from "capture-website";
import { basename, join } from "node:path";
import { rm } from "node:fs/promises";

const baseUrl = "https://" + configuration.domain;
const directory = "asset/screenshots/landing";

for (const path of screenshotConfiguration.landing.urls) {
  for (const options of screenshotConfiguration.landing.sizes) {
    const url = new URL(path, baseUrl);
    const file = join(directory, basename(url.pathname) + ".png");

    await rm(file);
    await captureWebsite.file(baseUrl + path, file, {
      delay: 4,
      height: options.height,
      scaleFactor: options.scale,
      width: options.width,
    });
  }
}
