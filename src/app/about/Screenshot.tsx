import { Image } from "../components";
import styles from "./Screenshot.module.scss";

interface Props {
  alt: string;
  src: string;
  width: number;
  height: number;
}

export const Screenshot = ({ alt, ...props }: Props): JSX.Element => (
  <Image {...props} alt={alt} className={styles.container} />
);
