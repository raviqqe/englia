export const measureTime = async <T>(
  name: string,
  callback: () => Promise<T>,
): Promise<void> => {
  const time = Date.now();

  const value = await callback();

  // biome-ignore lint/suspicious/noConsole: critical output
  console.log({ name, time: Date.now() - time, value });
};
