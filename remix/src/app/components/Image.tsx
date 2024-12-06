import classNames from "classnames";
import { type ImgHTMLAttributes, type JSX } from "react";
import styles from "./Image.module.css";

export interface Props
  extends Pick<ImgHTMLAttributes<HTMLImageElement>, "className" | "loading">,
    Required<
      Pick<
        ImgHTMLAttributes<HTMLImageElement>,
        "alt" | "height" | "src" | "width"
      >
    > {}

export const Image = ({ alt, className, ...props }: Props): JSX.Element => (
  <img alt={alt} className={classNames(styles.image, className)} {...props} />
);
