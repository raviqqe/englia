import { FaWindows } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";
import configuration from "@/configuration.json.js";

export const WindowsAppBadge = (): JSX.Element => (
  <AppBadge href={configuration.applicationLinks.windows} icons={<FaWindows />}>
    Windows
  </AppBadge>
);
