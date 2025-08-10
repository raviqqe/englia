import { StrictMode, startTransition } from "react";
import { hydrateRoot } from "react-dom/client";
import { HydratedRouter } from "react-router/dom";

// TODO Enable Sentry.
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
