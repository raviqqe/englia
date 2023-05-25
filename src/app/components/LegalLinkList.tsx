import { ExternalLink } from "./ExternalLink.jsx";

export const LegalLinkList = (): JSX.Element => (
  <span>
    <ExternalLink href="/terms-of-use">Terms of Use</ExternalLink>・
    <ExternalLink href="/privacy-policy">Privacy Policy</ExternalLink>
  </span>
);
