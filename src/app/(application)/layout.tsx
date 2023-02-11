"use client";

import { ReactNode } from "react";
import { Menu } from "./Menu";
import styles from "./layout.module.scss";
import { ApplicationProvider, SettingsProvider } from "@/app/hooks";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <SettingsProvider>
      <div className={styles.container}>
        <Menu />
        {children}
      </div>
    </SettingsProvider>
  </ApplicationProvider>
);
