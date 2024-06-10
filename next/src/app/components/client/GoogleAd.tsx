"use client";

import classNames from "classnames";
import { useAsync, useMedia } from "react-use";
import { useSettings } from "@/app/hooks/settings.jsx";
import { isBrowser } from "@/app/utility.js";
import configuration from "@/configuration.json";
import { errorReporter } from "@/main/client/error-reporter.js";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface Props {
  className?: string;
}

export const GoogleAd = ({ className }: Props): JSX.Element | null => {
  const { subscribed, theme, loading } = useSettings();
  const light = useMedia("(prefers-color-scheme: light)", true);
  const enabled = !subscribed && !loading.subscribed;

  useAsync(async () => {
    if (enabled) {
      try {
        (window.adsbygoogle ??= []).push({});
      } catch (error) {
        await errorReporter.report(error);
      }
    }
  }, [enabled]);

  return isBrowser && enabled ? (
    <div className={className}>
      <ins
        className="adsbygoogle"
        data-ad-client={configuration.adSense.client}
        data-ad-format="fluid"
        data-ad-layout-key="-gw-3+1f-3d+2z"
        data-ad-slot={
          configuration.adSense.slot[theme ?? (light ? "light" : "dark")]
        }
        style={{ display: "block" }}
      />
    </div>
  ) : null;
};
