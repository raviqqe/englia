import configuration from "@dictionary/application/configuration";
import { Outlet } from "@remix-run/react";
import { ApplicationContainer } from "./ApplicationContainer.js";
import { Menu } from "./Menu.js";
import { CookieConsent } from "~/app/components/client/CookieConsent.js";
import { NetworkStatus } from "~/app/components/client/NetworkStatus.js";
import { SettingsProvider } from "~/app/hooks/settings.js";
import { useBrowser } from "~/app/hooks/browser.js";

export default (): JSX.Element => {
  const isBrowser = useBrowser();

  return (
    <SettingsProvider>
      <ApplicationContainer>
        <Menu />
        <Outlet />
      </ApplicationContainer>
      <NetworkStatus />
      <CookieConsent />
      {isBrowser && (
        <script
          crossOrigin=""
          defer
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${configuration.adSense.client}`}
        />
      )}
    </SettingsProvider>
  );
};
