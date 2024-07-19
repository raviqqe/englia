import classNames from "classnames";
import { type ImgHTMLAttributes } from "react";
import styles from "./Image.module.css";

export interface Props
  extends Required<
      Pick<
        ImgHTMLAttributes<HTMLImageElement>,
        "alt" | "height" | "src" | "width"
      >
    >,
    Pick<ImgHTMLAttributes<HTMLImageElement>, "className" | "loading"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <img className={classNames(styles.image, className)} {...props} />
);
