import classNames from "classnames";
import { defaultImport } from "default-import";
import defaultImage, { type ImageProps } from "next/image.js";
import styles from "./Image.module.scss";

const Component = defaultImport(defaultImage);

export interface Props
  extends Required<Pick<ImageProps, "alt" | "height" | "src" | "width">>,
    Pick<ImageProps, "className" | "loading"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <Component className={classNames(styles.image, className)} {...props} />
);
