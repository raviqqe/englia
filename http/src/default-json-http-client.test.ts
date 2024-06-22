import { it } from "vitest";
import { DefaultJsonHttpClient } from "./default-json-http-client.js";
import { FetchHttpClient } from "./fetch-http-client.js";

it("creates an HTTP client", () => {
  new DefaultJsonHttpClient(new FetchHttpClient());
});
