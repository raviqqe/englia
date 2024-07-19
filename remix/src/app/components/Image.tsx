import classNames from "classnames";
import styles from "./Image.module.css";
import { AllHTMLAttributes } from "react";

export interface Props
  extends Required<
      Pick<
        AllHTMLAttributes<HTMLImageElement>,
        "alt" | "height" | "src" | "width"
      >
    >,
    Pick<AllHTMLAttributes<HTMLImageElement>, "className"> {}

export const Image = ({ className, ...props }: Props): JSX.Element => (
  <img className={classNames(styles.image, className)} {...props} />
);
