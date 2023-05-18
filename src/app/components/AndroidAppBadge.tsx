import { FaAndroid } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";
import configuration from "@/configuration.json.js";

export const AndroidAppBadge = (): JSX.Element => (
  <AppBadge href={configuration.applicationLinks.android} icons={<FaAndroid />}>
    Android
  </AppBadge>
);
