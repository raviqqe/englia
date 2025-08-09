import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { FaAndroid } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";

export const AndroidAppBadge = (): JSX.Element => (
  <AppBadge
    icons={<FaAndroid color="#3DDC84" />}
    to={configuration.applicationLinks.android}
  >
    Android
  </AppBadge>
);
