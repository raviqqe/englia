import { ExternalLink } from "@/app/components/ExternalLink";
import configuration from "@/configuration.json";

export const WiktionaryNotice = (): JSX.Element => (
  <span>
    {configuration.name} is powered⚡ by open data at{" "}
    <ExternalLink href="https://en.wiktionary.org/">Wiktionary</ExternalLink>{" "}
    licensed under{" "}
    <ExternalLink href="https://creativecommons.org/licenses/by-sa/3.0/">
      CC BY-SA 3.0
    </ExternalLink>
    .
  </span>
);
