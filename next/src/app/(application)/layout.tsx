import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer.jsx";
import { Menu } from "./Menu.jsx";
import { CookieConsent } from "@/app/components/client/CookieConsent.jsx";
import { NetworkStatus } from "@/app/components/client/NetworkStatus.jsx";
import { SettingsProvider } from "@/app/hooks/settings.jsx";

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
