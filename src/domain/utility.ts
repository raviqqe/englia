import { canonicalize } from "json-canonicalize";

export const canonicalizeJson = <T>(json: T): T =>
  JSON.parse(canonicalize(json)) as T;
