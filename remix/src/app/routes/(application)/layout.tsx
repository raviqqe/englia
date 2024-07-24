import configuration from "@dictionary/application/configuration";
import { defaultImport } from "default-import";
import defaultScript from "next/script.js";
import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer.js";
import { Menu } from "./Menu.js";
import { CookieConsent } from "~/app/components/client/CookieConsent.js";
import { NetworkStatus } from "~/app/components/client/NetworkStatus.js";
import { SettingsProvider } from "~/app/hooks/settings.js";

const Script = defaultImport(defaultScript);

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
    <Script
      crossOrigin="anonymous"
      defer
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${configuration.adSense.client}`}
      strategy="afterInteractive"
    />
  </SettingsProvider>
);
