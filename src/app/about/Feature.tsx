import { ReactNode } from "react";
import styles from "./Feature.module.scss";
import classNames from "classnames/bind";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  image: ReactNode;
  children: ReactNode;
  imagePosition?: "left" | "right" | "center";
}

export const Feature = ({
  className,
  image,
  children,
  imagePosition = "center",
}: Props): JSX.Element => (
  <div className={classes(styles.container, imagePosition, className)}>
    <div className={styles.content}>{children}</div>
    {image}
  </div>
);
