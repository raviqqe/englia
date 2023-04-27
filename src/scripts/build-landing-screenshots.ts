import configuration from "@/configuration.json";
import screenshotConfiguration from "@/../screenshots.json";
import captureWebsite from "capture-website";
import { basename, join } from "node:path";

const directory = "asset/screenshots/landing";

for (const path of screenshotConfiguration.landing.urls) {
  const url = new URL(path);

  await captureWebsite.file(
    `https://${configuration.domain}${path}`,
    join(directory, basename(url.pathname) + ".png")
  );
}
