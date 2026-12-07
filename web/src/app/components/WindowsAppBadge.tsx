import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { FaWindows } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";

export const WindowsAppBadge = (): JSX.Element => (
  <AppBadge
    icons={<FaWindows color="#00A4EF" />}
    to={configuration.applicationLinks.windows}
  >
    Windows
  </AppBadge>
);
