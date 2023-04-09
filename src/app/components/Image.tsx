import classNames from "classnames";
import { ImageProps } from "next/image";
import styles from "./Image.module.scss";

interface Props extends Pick<ImageProps, "alt" | "className"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <Image className={classNames(styles.image, className)} {...props} />
);
