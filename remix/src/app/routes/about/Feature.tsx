import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./Feature.module.scss";
import { ImageContainer } from "./ImageContainer.js";

const classes = classNames.bind(styles);

interface Props {
  backgroundColor?: "blue" | "green" | "red";
  children: ReactNode;
  className?: string;
  image: ReactNode;
  imagePosition?: "bottom" | "left" | "right";
}

export const Feature = ({
  backgroundColor,
  children,
  className,
  image,
  imagePosition = "bottom",
}: Props): JSX.Element => (
  <div
    className={classes(
      styles.container,
      imagePosition,
      backgroundColor,
      className,
    )}
  >
    <div className={styles.content}>{children}</div>
    <ImageContainer>{image}</ImageContainer>
  </div>
);
