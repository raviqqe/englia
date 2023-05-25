import { FaChrome, FaFirefox } from "react-icons/fa/index.esm.js";
import { AppBadge } from "./AppBadge.jsx";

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
