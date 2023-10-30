import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer.js";
import { Menu } from "./Menu.js";
import { CookieConsent } from "@/app/components/client/CookieConsent.js";
import { NetworkStatus } from "@/app/components/client/NetworkStatus.js";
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
    <CookieConsent />
  </SettingsProvider>
);
