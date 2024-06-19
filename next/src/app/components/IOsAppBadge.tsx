import { FaApple } from "react-icons/fa";
import { AppBadge } from "./AppBadge.jsx";
import configuration from "@dictionary/application/configuration";

export const IOsAppBadge = (): JSX.Element => (
  <AppBadge
    href={configuration.applicationLinks.ios}
    icons={<FaApple color="black" />}
  >
    iOS
  </AppBadge>
);
