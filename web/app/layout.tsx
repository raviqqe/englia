import { ReactNode } from "react";
import "./globals.css";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps) => (
  <html lang="en">
    <head />
    <body>{children}</body>
  </html>
);
