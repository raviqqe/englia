import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./ImageContainer.module.css";
import { useVisible } from "@raviqqe/react-hooks";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ImageContainer = ({ children }: Props): JSX.Element => {
  const { ref, visible } = useVisible<HTMLDivElement>();

  return (
    <div className={classes("container", { visible })} ref={ref}>
      {children}
    </div>
  );
};
