export const measureTime = async <T>(
  name: string,
  callback: () => Promise<T>,
): Promise<void> => {
  const time = Date.now();

  const value = await callback();

  // eslint-disable-next-line no-console
  console.log({ name, time: Date.now() - time, value });
};
