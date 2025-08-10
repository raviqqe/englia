import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { FaApple } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";

export const IosAppBadge = (): JSX.Element => (
  <AppBadge
    icons={<FaApple color="black" />}
    to={configuration.applicationLinks.ios}
  >
    iOS
  </AppBadge>
);
