import configuration from "@dictionary/application/configuration";
import type { MetaFunction } from "@remix-run/cloudflare";

export const meta: MetaFunction = () => [
  { title: configuration.title },
  {
    content: configuration.description,
    name: "description",
  },
];

export default (): JSX.Element => (
  <div style={{ fontFamily: "system-ui, sans-serif", lineHeight: "1.8" }}>
    <h1>Welcome to Remix</h1>
    <ul>
      <li>
        <a
          href="https://remix.run/tutorials/blog"
          rel="noreferrer"
          target="_blank"
        >
          15m Quick start Blog Tutorial
        </a>
      </li>
      <li>
        <a
          href="https://remix.run/tutorials/jokes"
          rel="noreferrer"
          target="_blank"
        >
          Deep Dive Jokes App Tutorial
        </a>
      </li>
      <li>
        <a href="https://remix.run/docs" rel="noreferrer" target="_blank">
          Remix Docs
        </a>
      </li>
    </ul>
  </div>
);
