"use client";

import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./global.scss";
import { ApplicationProvider } from "./hooks";

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

// TODO When ApplicationProvider is applied at `/(application)/laytout.tsx`,
// we can't SSR pages correctly especially in search pages. But why?
export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <html lang="en">
      <head />
      <body className={font.className}>{children}</body>
    </html>
  </ApplicationProvider>
);
