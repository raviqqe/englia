import { type ReactNode } from "react";
import { Menu } from "./Menu";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <>
    <Menu />
    {children}
  </>
);
