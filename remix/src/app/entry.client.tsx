import { RemixBrowser } from "@remix-run/react";
import { startTransition, StrictMode, useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import * as sentry from "@sentry/remix";
import { useLocation, useMatches } from "@remix-run/react";
import configuration from "@dictionary/application/configuration";

sentry.init({
  ...configuration.sentry.sdk,
  integrations: [
    sentry.browserTracingIntegration({
      useEffect,
      useLocation,
      useMatches,
    }),
    sentry.replayIntegration(),
  ],
});

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <RemixBrowser />
    </StrictMode>,
  );
});
