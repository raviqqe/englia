import { type ReactNode } from "react";
import { Menu } from "./Menu";
import { ApplicationContainer } from "./ApplicationContainer";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <ApplicationContainer>
    <Menu />
    {children}
  </ApplicationContainer>
);
