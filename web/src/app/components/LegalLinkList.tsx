import type { JSX } from "react";
import { ExternalLink } from "./ExternalLink.js";

export const LegalLinkList = (): JSX.Element => (
  <span>
    <ExternalLink to="/terms-of-use">Terms of Use</ExternalLink>・
    <ExternalLink to="/privacy-policy">Privacy Policy</ExternalLink>
  </span>
);
