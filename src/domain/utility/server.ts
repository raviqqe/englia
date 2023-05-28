import sortJson from "sort-json";

export const formatJson = <T>(json: T): T => sortJson(json);
