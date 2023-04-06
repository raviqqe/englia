import { FaWindows } from "react-icons/fa";
import { AppBadge } from "./AppBadge";
import configuration from "@/configuration.json";

export const IOsAppBadge = (): JSX.Element => (
  <AppBadge href={configuration.applicationLinks.windows} icons={<FaWindows />}>
    Windows
  </AppBadge>
);
