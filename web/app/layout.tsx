import { ReactNode } from "react";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps) => (
  <html lang="en">
    <head />
    <body>{children}</body>
  </html>
);
