import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import { Menu } from "./Menu";
import styles from "./layout.module.scss";
import "./globals.scss";
import { ApplicationProvider } from "./hooks/application";

const inter = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <html lang="en">
      <head />
      <body className={inter.className}>
        <div className={styles.container}>
          <Menu />
          {children}
        </div>
      </body>
    </html>
  </ApplicationProvider>
);
