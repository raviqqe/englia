import * as configuration from "@dictionary/application/configuration";
import { ExternalLink } from "./ExternalLink.jsx";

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
