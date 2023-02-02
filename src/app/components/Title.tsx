import { Bitter } from "@next/font/google";
import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./Title.module.scss";

const font = Bitter({ subsets: ["latin"] });

interface IProps {
  className?: string;
  children: ReactNode;
}

export const Title = ({ className, children }: IProps): JSX.Element => (
  <h1 className={classNames(styles.container, font.className, className)}>
    {children}
  </h1>
);
