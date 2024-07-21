import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./Feature.module.scss";
import { ImageContainer } from "./ImageContainer.jsx";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  image: ReactNode;
  children: ReactNode;
  imagePosition?: "bottom" | "left" | "right";
  backgroundColor?: "red" | "green" | "blue";
}

export const Feature = ({
  className,
  image,
  children,
  imagePosition = "bottom",
  backgroundColor,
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
