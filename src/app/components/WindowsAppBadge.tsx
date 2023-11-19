import { FaWindows } from "react-icons/fa";
import { AppBadge } from "./AppBadge.jsx";
import configuration from "@/configuration.json";

export const WindowsAppBadge = (): JSX.Element => (
  <AppBadge
    href={configuration.applicationLinks.windows}
    icons={<FaWindows color="#00A4EF" />}
  >
    Windows
  </AppBadge>
);
