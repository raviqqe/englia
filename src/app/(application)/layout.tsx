"use client";

import { ReactNode } from "react";
import { Menu } from "./Menu";
import styles from "./layout.module.scss";
import { ApplicationProvider } from "@/app/hooks";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <div className={styles.container}>
      <Menu />
      {children}
    </div>
  </ApplicationProvider>
);
