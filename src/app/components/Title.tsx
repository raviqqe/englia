import classNames from "classnames";
import { Roboto_Slab } from "next/font/google";
import { type ReactNode } from "react";
import styles from "./Title.module.scss.js";

const font = Roboto_Slab({ subsets: ["latin"] });

interface Props {
  className?: string;
  badge?: ReactNode;
  children: ReactNode;
}

export const Title = ({ className, badge, children }: Props): JSX.Element => (
  <div className={classNames(styles.container, className)}>
    <h1 className={classNames(styles.title, font.className)}>{children}</h1>
    {badge}
  </div>
);
