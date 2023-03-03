import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer.jsx";
import { Menu } from "./Menu.jsx";
import { ApplicationProvider, SettingsProvider } from "@/app/hooks/index.js";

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
