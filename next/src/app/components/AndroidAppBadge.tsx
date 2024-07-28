import * as configuration from "@dictionary/application/configuration";
import { FaAndroid } from "react-icons/fa";
import { AppBadge } from "./AppBadge.jsx";

export const AndroidAppBadge = (): JSX.Element => (
  <AppBadge
    href={configuration.applicationLinks.android}
    icons={<FaAndroid color="#3DDC84" />}
  >
    Android
  </AppBadge>
);
