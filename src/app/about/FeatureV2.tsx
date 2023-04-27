import { ReactNode } from "react";
import styles from "./FeatureV2.module.scss";
import classNames from "classnames/bind";

const classes = classNames.bind(styles);

interface Props {
  className?: string;
  image: ReactNode;
  children: ReactNode;
  imagePosition?: "left" | "right" | "center";
}

export const FeatureV2 = ({
  className,
  image,
  children,
  imagePosition = "center",
}: Props): JSX.Element => (
  <div className={classes(styles.container, { imagePosition }, className)}>
    {children}
    {image}
  </div>
);
