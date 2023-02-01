import { Nunito, Roboto_Slab } from "@next/font/google";
import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./Title.module.scss";

const robotoSlab = Nunito({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export const Title = ({ children }: IProps): JSX.Element => (
  <h1 className={classNames(styles.container, robotoSlab.className)}>
    {children}
  </h1>
);
