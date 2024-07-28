import * as configuration from "@dictionary/application/configuration";
import { FaApple } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";

export const IOsAppBadge = (): JSX.Element => (
  <AppBadge
    icons={<FaApple color="black" />}
    to={configuration.applicationLinks.ios}
  >
    iOS
  </AppBadge>
);
