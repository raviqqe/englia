import { normalizeText } from "./normalization";

export const sanitizeName = (name: string): string => {
  name = normalizeText(name);

  if (!name) {
    throw new Error("Name is empty");
  }

  return name;
};
