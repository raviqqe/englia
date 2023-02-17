"use client";

import classNames from "classnames/bind";
import { ReactNode, useEffect, useRef, useState } from "react";
import { useIntersection } from "react-use";
import styles from "./Feature.module.scss";

const classes = classNames.bind(styles);

interface IProps {
  title: ReactNode;
  image: ReactNode;
  children: ReactNode;
}

export const Feature = ({ title, image, children }: IProps): JSX.Element => {
  const ref = useRef(null);
  const intersection = useIntersection(ref, { threshold: 0.1 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(visible || !!intersection?.isIntersecting);
  }, [intersection?.isIntersecting]);

  return (
    <li className={classes("container", { visible })} ref={ref}>
      <div className={styles.image}>{image}</div>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{children}</p>
    </li>
  );
};
