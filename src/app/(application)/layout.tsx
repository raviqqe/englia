import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer";
import { Menu } from "./Menu";
import { SettingsProvider } from "@/app/hooks";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <SettingsProvider>
    <ApplicationContainer>
      <Menu />
      {children}
    </ApplicationContainer>
  </SettingsProvider>
);
