import { FaAndroid } from "react-icons/fa";
import { AppBadge } from "./AppBadge";

export const GooglePlayStoreBadge = (): JSX.Element => (
  <AppBadge icons={<FaAndroid />}>Android</AppBadge>
);
