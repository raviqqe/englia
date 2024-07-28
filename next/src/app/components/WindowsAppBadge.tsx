import * as configuration from "@dictionary/application/configuration";
import { FaWindows } from "react-icons/fa";
import { AppBadge } from "./AppBadge.jsx";

export const WindowsAppBadge = (): JSX.Element => (
  <AppBadge
    href={configuration.applicationLinks.windows}
    icons={<FaWindows color="#00A4EF" />}
  >
    Windows
  </AppBadge>
);
