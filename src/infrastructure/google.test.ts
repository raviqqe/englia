import { GooglePlayPurchaseManager } from "./google-play-purchase-manager";
import { it } from "vitest";
import configuration from "@/configuration.json";
import { SentryErrorReporter } from "./sentry-error-reporter";

it("runs", async () => {
  await new GooglePlayPurchaseManager(
    configuration.googlePlay.packageName,
    configuration.googlePlay.subscriptionId,
    new SentryErrorReporter()
  ).verifySubscription("foo");
});
