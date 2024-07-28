import * as configuration from "@dictionary/application/configuration";
import { FaApple } from "react-icons/fa";
import { AppBadge } from "./AppBadge.jsx";

export const IOsAppBadge = (): JSX.Element => (
  <AppBadge
    href={configuration.applicationLinks.ios}
    icons={<FaApple color="black" />}
  >
    iOS
  </AppBadge>
);
