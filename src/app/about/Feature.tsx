import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./Feature.module.scss";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  image: ReactNode;
  children: ReactNode;
  imagePosition?: "left" | "right" | "center";
  backgroundColor?: "red" | "green" | "blue";
}

export const Feature = ({
  className,
  image,
  children,
  imagePosition = "center",
  backgroundColor,
}: Props): JSX.Element => (
  <div
    className={classes(
      styles.container,
      imagePosition,
      backgroundColor,
      className
    )}
  >
    <div className={styles.content}>{children}</div>
    <div className={styles.image}>{image}</div>
  </div>
);
