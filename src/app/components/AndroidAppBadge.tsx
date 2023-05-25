import { FaAndroid } from "react-icons/fa/index.esm.js";
import { AppBadge } from "./AppBadge.jsx";
import configuration from "@/configuration.json";

export const AndroidAppBadge = (): JSX.Element => (
  <AppBadge href={configuration.applicationLinks.android} icons={<FaAndroid />}>
    Android
  </AppBadge>
);
