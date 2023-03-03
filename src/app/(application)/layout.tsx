import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer";
import { Menu } from "./Menu";
import { ApplicationProvider, SettingsProvider } from "@/app/hooks/index";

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
