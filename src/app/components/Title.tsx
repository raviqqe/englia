import classNames from "classnames";
import { type ReactNode } from "react";
import styles from "./Title.module.scss";
import { Roboto_Slab } from "next/font/google";

const font = Roboto_Slab({ subsets: ["latin"] });

interface Props {
  className?: string;
  children: ReactNode;
}

export const Title = ({ className, children }: Props): JSX.Element => (
  <h1 className={classNames(styles.container, font.className, className)}>
    {children}
  </h1>
);
