import configuration from "@dictionary/application/configuration";
import * as sentry from "@sentry/remix";
import { startTransition, StrictMode, useEffect } from "react";
import { hydrateRoot } from "react-dom/client";
import { useLocation, useMatches } from "react-router";
import { HydratedRouter } from "react-router/dom";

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
      <HydratedRouter />
    </StrictMode>,
  );
});
