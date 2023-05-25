import { FaWindows } from "react-icons/fa/index.esm.js";
import { AppBadge } from "./AppBadge.jsx";
import configuration from "@/configuration.json";

export const WindowsAppBadge = (): JSX.Element => (
  <AppBadge href={configuration.applicationLinks.windows} icons={<FaWindows />}>
    Windows
  </AppBadge>
);
