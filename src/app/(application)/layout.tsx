import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer";
import { Menu } from "./Menu";
import { SettingsProvider } from "@/app/hooks";
import { NetworkStatus } from "@/app/components/client";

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
