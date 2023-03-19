"use client";

import { GoogleAnalytics as Component } from "nextjs-google-analytics";
import configuration from "@/configuration.json";

export const GoogleAnalytics = (): JSX.Element => (
  <Component
    defaultConsent="denied"
    gaMeasurementId={configuration.googleAnalytics.measurementId}
    strategy="worker"
    trackPageViews
  />
);
