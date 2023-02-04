import { ReactNode } from "react";
import { Menu } from "./Menu";
import { ApplicationProvider } from "@/app/hooks";
import styles from "./layout.module.scss";
import "./globals.scss";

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
