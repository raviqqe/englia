import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer.jsx";
import { Menu } from "./Menu.jsx";
import { NetworkStatus } from "@/app/components/client.js";
import { SettingsProvider } from "@/app/hooks.js";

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
