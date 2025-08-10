import { writeFile } from "node:fs/promises";
import { basename, join } from "node:path";
import captureWebsite from "capture-website";
import sharp from "sharp";

interface ScreenshotConfiguration {
  height: number;
  scale: number;
  width: number;
}

export class ScreenshotCapturer {
  private readonly baseUrl: string;
  private readonly directory: string;

  public constructor(domain: string, directory: string) {
    this.baseUrl = `https://${domain}`;
    this.directory = directory;
  }

  public async capture(
    path: string,
    { height, scale, width }: ScreenshotConfiguration,
  ): Promise<void> {
    const url = new URL(path, this.baseUrl);
    const file = join(this.directory, `${basename(url.pathname)}.webp`);

    // biome-ignore lint/suspicious/noConsole: Critical output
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

    await writeFile(file, await sharp(file).resize(width, height).toBuffer());
  }
}
