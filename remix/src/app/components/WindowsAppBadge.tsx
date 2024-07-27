import configuration from "@dictionary/application/configuration";
import { FaWindows } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";

export const WindowsAppBadge = (): JSX.Element => (
  <AppBadge
    to={configuration.applicationLinks.windows}
    icons={<FaWindows color="#00A4EF" />}
  >
    Windows
  </AppBadge>
);
