import { buildCanonicalUrl, mergeMeta } from "~/app/utility.js";
import configuration from "@dictionary/application/configuration";
import { ApplicationContainer } from "./ApplicationContainer.js";
import { Menu } from "./Menu.js";
import { CookieConsent } from "~/app/components/client/CookieConsent.js";
import { NetworkStatus } from "~/app/components/client/NetworkStatus.js";
import { SettingsProvider } from "~/app/hooks/settings.js";
import { MetaFunction, Outlet } from "@remix-run/react";

export const metadata: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [
    {
      alternates: {
        canonical: buildCanonicalUrl("/definition"),
      },
    },
  ]);

export default (): JSX.Element => (
  <SettingsProvider>
    <ApplicationContainer>
      <Menu />
      <Outlet />
    </ApplicationContainer>
    <NetworkStatus />
    <CookieConsent />
    <script
      async
      crossOrigin="anonymous"
      defer
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${configuration.adSense.client}`}
    />
  </SettingsProvider>
);
