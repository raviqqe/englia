import { Inter } from "@next/font/google";
import { ReactNode } from "react";
import "./global.scss";

const font = Inter({ subsets: ["latin"] });

interface IProps {
  children: ReactNode;
}

// TODO When ApplicationProvider is applied at `(application)/layout.tsx`,
// we can't SSR pages fully, especially in search pages. But why?
// You can see the difference in response sizes on prefetch.
export default ({ children }: IProps): JSX.Element => (
  <html lang="en">
    <head />
    <body className={font.className}>{children}</body>
  </html>
);
