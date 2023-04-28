import styles from "./Screenshot.module.scss";
import { Image } from "../components";

interface Props {
  alt: string;
  src: string;
  width: number;
  height: number;
}

export const Screenshot = (props: Props): JSX.Element => (
  <Image {...props} className={styles.container} />
);
