import { Roboto_Slab } from "@next/font/google";
import classNames from "classnames";
import { ReactNode } from "react";
import styles from "./SettingItem.module.scss";

const robotoSlab = Roboto_Slab({ subsets: ["latin"] });

interface IProps {
  title: string;
  children: ReactNode;
}

export const SettingItem = ({ title, children }: IProps): JSX.Element => (
  <section className={styles.container}>
    <h2 className={classNames(styles.title, robotoSlab.className)}>{title}</h2>
    {children}
  </section>
);
