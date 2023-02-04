import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./globals.scss";

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <html lang="en">
    <head />
    <body className={font.className}>{children}</body>
  </html>
);
