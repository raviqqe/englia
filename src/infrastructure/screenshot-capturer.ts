import captureWebsite from "capture-website";
import { basename, join } from "node:path";

interface ScreenshotOptions {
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
    { width, height, scale }: ScreenshotOptions
  ): Promise<void> {
    const url = new URL(path, this.baseUrl);
    const file = join(
      this.directory,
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
