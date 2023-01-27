import { ExternalLink } from "./ExternalLink";

export const WiktionaryNotice = () => (
  <div>
    Powered⚡ by open data at{" "}
    <ExternalLink href="https://en.wiktionary.org/">Wiktionary</ExternalLink>{" "}
    licensed under{" "}
    <ExternalLink href="https://creativecommons.org/licenses/by-sa/3.0/">
      CC BY-SA 3.0
    </ExternalLink>
    .
  </div>
);
