import { useVisible } from "@raviqqe/react-hooks";
import classNames from "classnames/bind.js";
import { useEffect, useState, type JSX, type ReactNode } from "react";
import styles from "./ImageContainer.module.css";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ImageContainer = ({ children }: Props): JSX.Element => {
  const { ref, visible } = useVisible<HTMLDivElement>();
  const [viewed, setViewed] = useState(false);

  useEffect(() => {
    setViewed((viewed) => viewed || visible);
  }, [visible]);

  return (
    <div className={classes("container", { viewed })} ref={ref}>
      {children}
    </div>
  );
};
