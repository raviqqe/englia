import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer";
import { Menu } from "./Menu";
import { ApplicationProvider, SettingsProvider } from "@/app/hooks";
import { Toaster } from "react-hot-toast";

interface IProps {
  children: ReactNode;
}

export default ({ children }: IProps): JSX.Element => (
  <ApplicationProvider>
    <SettingsProvider>
      <ApplicationContainer>
        <Menu />
        {children}
        <Toaster />
      </ApplicationContainer>
    </SettingsProvider>
  </ApplicationProvider>
);
