import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer";
import { Menu } from "./Menu";
import { NetworkStatus } from "@/app/components/client";
import { SettingsProvider } from "@/app/hooks";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <SettingsProvider>
    <ApplicationContainer>
      <Menu />
      {children}
    </ApplicationContainer>
    <NetworkStatus />
  </SettingsProvider>
);
