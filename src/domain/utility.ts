import sortJson from "sort-json";

export const canonicalizeJson = <T>(json: T): T => sortJson(json);
