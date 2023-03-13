export const sleep = async (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const defer = <T, F extends (...args: never[]) => Promise<T>>(
  callback: F
): ((...args: Parameters<F>) => Promise<T>) => {
  let cache: Promise<T> | undefined = undefined;

  return async (...args: Parameters<F>): Promise<T> => {
    const lastCache = cache;
    cache = callback(...args);

    return lastCache ?? cache;
  };
};

export const isAlphabetic = (text: string): boolean =>
  [...text].every(
    (character) => character.toLowerCase() !== character.toUpperCase()
  );

export const capitalizeText = (text: string): string =>
  text[0] ? text[0].toUpperCase() + text.slice(1) : "";
