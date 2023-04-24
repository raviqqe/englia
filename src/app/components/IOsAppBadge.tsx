import { FaApple } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";
import configuration from "@/configuration.json.js";

export const IOsAppBadge = (): JSX.Element => (
  <AppBadge href={configuration.applicationLinks.ios} icons={<FaApple />}>
    iOS
  </AppBadge>
);
