import classNames from "classnames";
import defaultComponent, { type ImageProps } from "next/image.js";
import styles from "./Image.module.scss";
import { defaultImport } from "default-import";

const Component = defaultImport(defaultComponent);

interface Props
  extends Required<Pick<ImageProps, "alt" | "height" | "src" | "width">>,
    Pick<ImageProps, "className"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <Component className={classNames(styles.image, className)} {...props} />
);
