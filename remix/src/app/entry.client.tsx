import configuration from "@dictionary/application/configuration";
import { startTransition, StrictMode } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

// sentry.init({
//   ...configuration.sentry.sdk,
//   integrations: [
//     sentry.browserTracingIntegration(),
//     sentry.replayIntegration(),
//   ],
// });

startTransition(() => {
  hydrateRoot(
    document,
    <StrictMode>
      <HydratedRouter />
    </StrictMode>,
  );
});
