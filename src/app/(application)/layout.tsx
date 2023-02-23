"use client";

import classNames from "classnames/bind";
import { ReactNode, Suspense } from "react";
import { Menu } from "./Menu";
import styles from "./layout.module.scss";
import {
  ApplicationProvider,
  SettingsProvider,
  useSettings,
} from "@/app/hooks";

const classes = classNames.bind(styles);

const Container = ({ children }: { children: ReactNode }): JSX.Element => {
  const { darkMode } = useSettings();

  return (
    <div className={classes("container", { dark: darkMode })}>
      <div className={styles.content}>{children}</div>
    </div>
  );
};

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <SettingsProvider>
      <Container>
        <Menu />
        <Suspense>{children}</Suspense>
      </Container>
    </SettingsProvider>
  </ApplicationProvider>
);
