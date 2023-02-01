import { Bitter } from "@next/font/google";
import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./Title.module.scss";

const font = Bitter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export const Title = ({ children }: IProps): JSX.Element => (
  <h1 className={classNames(styles.container, font.className)}>{children}</h1>
);
