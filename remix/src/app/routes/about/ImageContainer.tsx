"use client";

import { useVisible } from "@raviqqe/react-hooks";
import classNames from "classnames/bind.js";
import { type JSX, type ReactNode, useEffect, useRef, useState } from "react";
import styles from "./ImageContainer.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ImageContainer = ({ children }: Props): JSX.Element => {
  const ref = useRef(null);
  const visible = useVisible(ref);
  const [viewed, setViewed] = useState(false);

  useEffect(() => {
    setViewed((viewed) => viewed || visible);
  }, [visible]);

  return (
    <div className={classes("root", { viewed })} ref={ref}>
      {children}
    </div>
  );
};
