import * as configuration from "@dictionary/application/configuration";
import { defaultImport } from "default-import";
import defaultScript from "next/script.js";
import { type ReactNode } from "react";
import { ApplicationContainer } from "./ApplicationContainer.jsx";
import { Menu } from "./Menu.jsx";
import { CookieConsent } from "@/app/components/client/CookieConsent.jsx";
import { NetworkStatus } from "@/app/components/client/NetworkStatus.jsx";
import { SettingsProvider } from "@/app/hooks/settings.jsx";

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
