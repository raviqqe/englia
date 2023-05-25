import classNames from "classnames";
import defaultImage, { type ImageProps } from "next/image.js";
import styles from "./Image.module.scss";
import { defaultImport } from "default-import";

const Component = defaultImport(defaultImage);

export interface Props
  extends Required<Pick<ImageProps, "alt" | "height" | "src" | "width">>,
    Pick<ImageProps, "className" | "loading"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <Component className={classNames(styles.image, className)} {...props} />
);
