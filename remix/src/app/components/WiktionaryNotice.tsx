import configuration from "@dictionary/application/configuration";
import type { JSX } from "react";
import { ExternalLink } from "./ExternalLink.js";

export const WiktionaryNotice = (): JSX.Element => (
  <span>
    {configuration.name} is powered⚡ by open data at{" "}
    <ExternalLink to="https://en.wiktionary.org/">Wiktionary</ExternalLink>{" "}
    licensed under{" "}
    <ExternalLink to="https://creativecommons.org/licenses/by-sa/4.0/">
      CC BY-SA 4.0
    </ExternalLink>
    .
  </span>
);
