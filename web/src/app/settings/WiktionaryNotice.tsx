import Link from "next/link";

export const WiktionaryNotice = () => (
  <div>
    Powered by open data at{" "}
    <Link href="https://en.wiktionary.org/">Wiktionary</Link> licensed under{" "}
    <Link href="https://creativecommons.org/licenses/by-sa/3.0/">
      CC BY-SA 3.0
    </Link>
  </div>
);
