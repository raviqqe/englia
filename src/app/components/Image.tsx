import classNames from "classnames";
import { ImageProps } from "next/image";
import styles from "./Image.module.scss";

interface Props
  extends Required<Pick<ImageProps, "alt" | "height" | "src" | "width">>,
    Pick<ImageProps, "className"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <Image className={classNames(styles.image, className)} {...props} />
);
