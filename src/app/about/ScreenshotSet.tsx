import styles from "./ScreenshotSet.module.scss";
import { Image } from "../components";

interface Props {
  mobileSrc: string;
  desktopSrc: string;
}

export const ScreenshotSet = ({
  mobileSrc,
  desktopSrc,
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
