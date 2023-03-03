import { ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer.js";
import { Menu } from "./Menu.js";
import { ApplicationProvider, SettingsProvider } from "@/app/hooks";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <SettingsProvider>
      <ApplicationContainer>
        <Menu />
        {children}
      </ApplicationContainer>
    </SettingsProvider>
  </ApplicationProvider>
);
