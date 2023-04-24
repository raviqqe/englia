import { FaChrome, FaFirefox } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";

export const WebAppBadge = (): JSX.Element => (
  <AppBadge
    href="/"
    icons={
      <>
        <FaChrome />
        <FaFirefox />
      </>
    }
  >
    Web
  </AppBadge>
);
