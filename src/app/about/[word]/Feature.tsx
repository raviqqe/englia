"use client";

import classNames from "classnames/bind.js";
import { type ReactNode } from "react";
import styles from "./Feature.module.scss";
import { useVisible } from "@/app/hooks/visible.js";

const classes = classNames.bind(styles);

interface IProps {
  title: ReactNode;
  image: ReactNode;
  children: ReactNode;
}

export const Feature = ({ title, image, children }: IProps): JSX.Element => {
  const { ref, visible } = useVisible(0.3);

  return (
    <li className={classes("container", { visible })} ref={ref}>
      <div className={styles.image}>{image}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{children}</p>
    </li>
  );
};
