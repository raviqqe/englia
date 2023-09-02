import { list } from "@vercel/blob";

const prefix = "examples/description";

// eslint-disable-next-line no-console
console.log({ prefix });

const measureTime = async (name: string, callback: () => Promise<void>) => {
  const time = Date.now();

  await callback();

  console.log({ name, time: Date.now() - time });
};

await measureTime("list", async () => {
  await list({ limit: 10, prefix });
});
