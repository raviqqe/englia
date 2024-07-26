import { execFile } from "node:child_process";
import { basename, join } from "node:path";
import { promisify } from "node:util";
// @ts-expect-error slow capture-website install
import captureWebsite from "capture-website"; // eslint-disable-line import-x/no-unresolved

interface ScreenshotConfiguration {
  width: number;
  height: number;
  scale: number;
}

export class ScreenshotCapturer {
  private readonly baseUrl: string;

  constructor(
    domain: string,
    private readonly directory: string,
  ) {
    this.baseUrl = `https://${domain}`;
  }

  public async capture(
    path: string,
    { width, height, scale }: ScreenshotConfiguration,
  ): Promise<void> {
    const url = new URL(path, this.baseUrl);
    const file = join(this.directory, basename(url.pathname) + ".webp");

    // eslint-disable-next-line no-console
    console.log({
      file,
      height,
      scale,
      url: url.toString(),
      width,
    });

    // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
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
