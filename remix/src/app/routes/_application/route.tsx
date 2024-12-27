import configuration from "@dictionary/application/configuration";
import { useBrowser } from "@raviqqe/react-hooks";
import classNames from "classnames";
import { type JSX } from "react";
import { FaArrowsRotate } from "react-icons/fa6";
import { isRouteErrorResponse, Outlet, useRouteError } from "react-router";
import { ApplicationContainer } from "./ApplicationContainer.js";
import { Menu } from "./Menu.js";
import styles from "./route.module.css";
import { Button } from "~/app/components/Button.js";
import { CookieConsent } from "~/app/components/client/CookieConsent.js";
import { NetworkStatus } from "~/app/components/client/NetworkStatus.js";
import { SettingsProvider } from "~/app/hooks/settings.js";

export const ErrorBoundary = (): JSX.Element => {
  const error = useRouteError();

  return (
    <ApplicationContainer className={styles.container}>
      <div className={classNames(styles.content, styles.error)}>
        {isRouteErrorResponse(error)
          ? `${error.status} ${error.statusText}`
          : error instanceof Error
            ? error.message
            : "Something went wrong."}
        <Button
          icon={<FaArrowsRotate />}
          onClick={() => window.location.reload()}
        >
          Reload
        </Button>
      </div>
    </ApplicationContainer>
  );
};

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
          async
          crossOrigin="anonymous"
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${configuration.adSense.client}`}
        />
      )}
    </SettingsProvider>
  );
};
