export const validateVariable = (value: unknown): string => {
  if (typeof value !== "string") {
    throw new Error("A required environment variable is not defined");
  }

  return value;
};
