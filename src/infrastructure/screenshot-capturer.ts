import { execFile } from "node:child_process";
import { basename, join } from "node:path";
import { promisify } from "node:util";
import captureWebsite from "capture-website";

interface ScreenshotConfiguration {
  width: number;
  height: number;
  scale: number;
}

export class ScreenshotCapturer {
  private readonly baseUrl: string;

  constructor(domain: string, private readonly directory: string) {
    this.baseUrl = `https://${domain}`;
  }

  public async capture(
    path: string,
    { width, height, scale }: ScreenshotConfiguration
  ): Promise<void> {
    const url = new URL(path, this.baseUrl);
    const file = join(
      this.directory,
      `${width}x${height}`,
      basename(url.pathname) + ".png"
    );

    // eslint-disable-next-line no-console
    console.log({
      file,
      height,
      scale,
      url: url.toString(),
      width,
    });

    await captureWebsite.file(url.toString(), file, {
      delay: 4,
      height: Math.round(height / scale),
      scaleFactor: scale,
      width: Math.round(width / scale),
    });

    await promisify(execFile)("mogrify", [
      "-resize",
      `${width}x${height}!`,
      file,
    ]);
  }
}
