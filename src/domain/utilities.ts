export const sleep = async (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const defer = <T extends (...args: unknown[]) => Promise<never>>(
  callback: T
): ((...args: Parameters<T>) => Promise<ReturnType<T>>) => {
  let cache: Promise<ReturnType<T>>;

  return async (...args: Parameters<T>): Promise<ReturnType<T>> => {
    const lastCache = cache;
    cache = callback(args);

    return lastCache ?? cache;
  };
};
