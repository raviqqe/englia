import classNames from "classnames/bind";
import { type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { Toaster } from "@/app/components/client";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
}

export const ApplicationContainer = ({ children }: Props): JSX.Element => (
  <div className={classes("container")}>
    <div className={classes("content")}>{children}</div>
    <Toaster />
  </div>
);
