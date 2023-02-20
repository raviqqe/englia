"use client";

import { ReactNode } from "react";
import { Menu } from "./Menu";
import styles from "./layout.module.scss";
import {
  ApplicationProvider,
  SettingsProvider,
  useSettings,
} from "@/app/hooks";
import classNames from "classnames/bind";

const classes = classNames.bind(styles);

interface IProps {
  children: ReactNode;
}

const Container = ({ children }: { children: ReactNode }): JSX.Element => {
  const { darkMode } = useSettings();

  return (
    <div className={classes("container", { dark: darkMode })}>
      <div className={styles.content}>{children}</div>
    </div>
  );
};

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <SettingsProvider>
      <Container>
        <Menu />
        {children}
      </Container>
    </SettingsProvider>
  </ApplicationProvider>
);
