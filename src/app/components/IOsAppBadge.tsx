import { FaApple } from "react-icons/fa/index.esm.js";
import { AppBadge } from "./AppBadge.jsx";
import configuration from "@/configuration.json";

export const IOsAppBadge = (): JSX.Element => (
  <AppBadge href={configuration.applicationLinks.ios} icons={<FaApple />}>
    iOS
  </AppBadge>
);
