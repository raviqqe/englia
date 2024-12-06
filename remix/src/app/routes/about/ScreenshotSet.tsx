import { type JSX } from "react";
import { Image } from "./Image.js";
import styles from "./ScreenshotSet.module.css";

interface Props {
  desktopSrc: string;
  mobileSrc: string;
}

export const ScreenshotSet = ({
  desktopSrc,
  mobileSrc,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <Image
      alt="Desktop screenshot"
      className={styles.desktop}
      height={720}
      src={desktopSrc}
      width={1280}
    />
    <Image
      alt="Mobile screenshot"
      className={styles.mobile}
      height={800}
      src={mobileSrc}
      width={450}
    />
  </div>
);
