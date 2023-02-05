import { ExternalLink } from "@/app/components/ExternalLink";

export const LegalNotice = (): JSX.Element => (
  <span>
    <ExternalLink href="/terms-of-use">Terms of Use</ExternalLink>・
    <ExternalLink href="/privacy-policy">Privacy Policy</ExternalLink>
  </span>
);
