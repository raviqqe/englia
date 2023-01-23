import { ReactNode } from "react";
import { Inter } from "@next/font/google";
import "./globals.scss";

const inter = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps) => (
  <html lang="en">
    <head />
    <body className={inter.className}>{children}</body>
  </html>
);
