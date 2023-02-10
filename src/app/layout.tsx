"use client";

import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./global.scss";
import { ApplicationProvider } from "./hooks";

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <html lang="en">
      <head />
      <body className={font.className}>{children}</body>
    </html>
  </ApplicationProvider>
);
