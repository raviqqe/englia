import type { JSX } from "react";
import { FaChrome, FaFirefox } from "react-icons/fa";
import { AppBadge } from "./AppBadge.js";

export const WebAppBadge = (): JSX.Element => (
  <AppBadge
    icons={
      <>
        <FaChrome />
        <FaFirefox />
      </>
    }
    to="/definition"
  >
    Web
  </AppBadge>
);
