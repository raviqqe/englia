export const buildKey = (namespaces: string[], key: string): string =>
  [...namespaces, key].join(":").replace(/\s/g, "_");
