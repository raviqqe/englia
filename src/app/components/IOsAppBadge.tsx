import { FaApple } from "react-icons/fa";
import { AppBadge } from "./AppBadge.jsx";
import configuration from "@/configuration.json";

export const IOsAppBadge = (): JSX.Element => (
  <AppBadge
    href={configuration.applicationLinks.ios}
    icons={<FaApple color="black" />}
  >
    iOS
  </AppBadge>
);
