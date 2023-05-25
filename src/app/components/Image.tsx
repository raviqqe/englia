import classNames from "classnames";
import Component, { type ImageProps } from "next/image.js";
import styles from "./Image.module.scss";

export interface Props
  extends Required<Pick<ImageProps, "alt" | "height" | "src" | "width">>,
    Pick<ImageProps, "className" | "loading"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <Component className={classNames(styles.image, className)} {...props} />
);
