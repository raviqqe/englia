"use client";

import { GoogleAnalytics as Component } from "nextjs-google-analytics";
import configuration from "@/configuration.json.js";

export const GoogleAnalytics = (): JSX.Element => (
  <Component
    gaMeasurementId={configuration.googleAnalytics.measurementId}
    trackPageViews
  />
);
