import classNames from "classnames";
import type { JSX } from "react";
import { FaArrowsRotate } from "react-icons/fa6";
import { isRouteErrorResponse, Outlet, useRouteError } from "react-router";
import { Button } from "~/app/components/Button.js";
import { CookieConsent } from "~/app/components/client/CookieConsent.js";
import { NetworkStatus } from "~/app/components/client/NetworkStatus.js";
import { SettingsProvider } from "~/app/hooks/settings.js";
import { ApplicationContainer } from "./ApplicationContainer.js";
import { Menu } from "./Menu.js";
import styles from "./route.module.css";

export const ErrorBoundary = (): JSX.Element => {
  const error = useRouteError();

  return (
    <ApplicationContainer className={styles.root}>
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

export default (): JSX.Element => (
  <SettingsProvider>
    <ApplicationContainer>
      <Menu />
      <Outlet />
    </ApplicationContainer>
    <NetworkStatus />
    <CookieConsent />
  </SettingsProvider>
);
