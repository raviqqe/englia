import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import { Menu } from "./Menu";
import styles from "./layout.module.scss";
import "./globals.scss";
import { useAsync } from "react-use";
import { initializeClientApplication } from "..";
import { ApplicationContext } from "./hooks/application";

const inter = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => {
  const { value } = useAsync(initializeClientApplication, []);

  return (
    <ApplicationContext.Provider value={value ?? null}>
      <html lang="en">
        <head />
        <body className={inter.className}>
          <div className={styles.container}>
            <Menu />
            {children}
          </div>
        </body>
      </html>
    </ApplicationContext.Provider>
  );
};
