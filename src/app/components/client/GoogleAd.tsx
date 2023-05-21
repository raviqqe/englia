"use client";

import classNames from "classnames";
import { useAsync } from "react-use";
import styles from "./GoogleAd.module.scss";
import { useSettings } from "@/app/hooks";
import { errorReporter } from "@/main/client";
import configuration from "@/configuration.json";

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
  const enabled = !subscribed && !loading.subscribed;

  useAsync(async () => {
    if (enabled) {
      try {
        (window.adsbygoogle ??= []).push({});
      } catch (error) {
        await errorReporter.report(error);
      }
    }
  }, [enabled, theme]);

  return enabled ? (
    <ins
      className={classNames(styles.container, "adsbygoogle", className)}
      data-ad-client={configuration.adSense.client}
      data-ad-format="fluid"
      data-ad-layout-key="-gw-3+1f-3d+2z"
      data-ad-slot={configuration.adSense.slot[theme ?? "light"]}
      style={{ display: "block" }}
    />
  ) : null;
};
