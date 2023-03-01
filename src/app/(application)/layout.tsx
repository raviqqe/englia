import { ReactNode } from "react";
import { Menu } from "./Menu";
import { ApplicationProvider, SettingsProvider } from "@/app/hooks";
import { ApplicationContainer } from "./ApplicationContainer";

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
