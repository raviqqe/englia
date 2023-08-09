import { canonicalize } from "json-canonicalize";

export const formatJson = <T>(json: T): T =>
  JSON.parse(canonicalize(json)) as T;
