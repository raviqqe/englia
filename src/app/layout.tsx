"use client";

import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./global.scss";
import { ApplicationProvider } from "./hooks";

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

// TODO When ApplicationProvider is applied at `(application)/laytout.tsx`,
// we can't SSR pages fully, especially in search pages. But why?
// You can see the difference in response sizes on prefetch.
export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <html lang="en">
      <head />
      <body className={font.className}>{children}</body>
    </html>
  </ApplicationProvider>
);
